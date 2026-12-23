import axios from 'axios';

/**
 * API client.
 *
 * The access token lives only in memory (never in localStorage), so an XSS bug
 * cannot read it from storage. After a page load it is restored from the
 * httpOnly refresh-token cookie via refreshSession(). localStorage keeps only
 * the non-secret `user` object, used as a hint that a session exists.
 */

const USER_KEY = 'user';

let accessToken = null;
let refreshInFlight = null;

export const setAccessToken = (token) => { accessToken = token || null; };

export const getStoredUser = () => {
    try {
        return JSON.parse(localStorage.getItem(USER_KEY));
    } catch {
        return null;
    }
};

export const storeUser = (user) => {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
};

/** Stores the result of login/register/refresh/reset-password. */
export const startSession = ({ token, user } = {}) => {
    setAccessToken(token);
    storeUser(user);
};

export const clearSession = () => {
    accessToken = null;
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem('token'); // left over from older versions
};

/**
 * Gets a new access token from the refresh cookie. Concurrent callers share one
 * request. Resolves to the token, or null when there is no valid session.
 */
export const refreshSession = () => {
    if (!refreshInFlight) {
        refreshInFlight = axios
            .post('/api/auth/refresh', {}, { withCredentials: true })
            .then(({ data }) => {
                startSession(data);
                return data?.token || null;
            })
            .catch(() => null)
            .finally(() => { refreshInFlight = null; });
    }
    return refreshInFlight;
};

const api = axios.create({
    baseURL: '/api',
    withCredentials: true,
    headers: { 'Content-Type': 'application/json' },
});

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

const isNetworkError = (error) => !error.response && (
    error.code === 'ERR_NETWORK' ||
    error.code === 'ERR_NETWORK_CHANGED' ||
    error.message === 'Network Error'
);

const isAuthEndpoint = (url = '') => url.includes('/auth/login') || url.includes('/auth/refresh');

const isAuthPage = () => ['/login', '/register'].includes(window.location.pathname);

api.interceptors.request.use((config) => {
    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }
    // For FormData requests, let the browser set the multipart boundary.
    if (config.data instanceof FormData) {
        delete config.headers['Content-Type'];
    }
    return config;
});

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const status = error?.response?.status;
        const request = error?.config;

        // Retry up to 2 times on transient network errors (ERR_NETWORK_CHANGED, etc.)
        if (isNetworkError(error) && request && (request._retryCount || 0) < 2) {
            request._retryCount = (request._retryCount || 0) + 1;
            await delay(request._retryCount * 800);
            return api(request);
        }

        // Expired or missing access token: refresh once and retry.
        // Safe for mutations too: the security filter rejects 401 before the handler runs.
        if (status === 401 && request && !request._retry && !isAuthEndpoint(String(request.url))) {
            request._retry = true;
            const token = await refreshSession();
            if (token) {
                request.headers = request.headers || {};
                request.headers.Authorization = `Bearer ${token}`;
                return api(request);
            }
        }

        if (status === 401) {
            clearSession();
            if (!isAuthPage()) window.location.href = '/login';
        }

        if (status && status >= 500) {
            console.error('Server xatosi:', status, error?.response?.data);
        } else if (isNetworkError(error)) {
            console.error('Tarmoq xatosi: server yoki internet muammosi');
        }

        return Promise.reject(error);
    }
);

export default api;

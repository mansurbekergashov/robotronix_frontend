// API client.
//
// The access token lives only in memory (never in localStorage), so an XSS bug
// cannot read it from storage. After a page load it is restored from the
// httpOnly refresh-token cookie via refreshSession(). localStorage keeps only
// the non-secret `user` object, used as a hint that a session exists.
const API_BASE_URL = '/api';
const USER_KEY = 'user';

let accessToken = null;
let refreshInFlight = null;

/** Stores the result of login/refresh. */
export function startSession(data) {
    accessToken = data?.token || null;
    if (data?.user) localStorage.setItem(USER_KEY, JSON.stringify(data.user));
}

export function clearSession() {
    accessToken = null;
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem('token'); // left over from older versions
    localStorage.removeItem('refreshToken');
}

/**
 * Gets a new access token from the refresh cookie. Concurrent callers share one
 * request. Resolves to the token, or null when there is no valid session.
 */
export function refreshSession() {
    if (!refreshInFlight) {
        refreshInFlight = fetch(`${API_BASE_URL}/auth/refresh`, {
            method: 'POST',
            credentials: 'include',
            headers: { 'Content-Type': 'application/json' },
        })
            .then(res => (res.ok ? res.json() : null))
            .then(data => {
                if (!data?.token) return null;
                startSession(data);
                return data.token;
            })
            .catch(() => null)
            .finally(() => { refreshInFlight = null; });
    }
    return refreshInFlight;
}

class ApiClient {
    constructor(baseURL) {
        this.baseURL = baseURL;
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;

        const headers = {
            ...(accessToken && { 'Authorization': `Bearer ${accessToken}` }),
            ...options.headers,
        };

        if (!('Content-Type' in headers)) {
            headers['Content-Type'] = 'application/json';
        }
        Object.keys(headers).forEach(key => {
            if (headers[key] === undefined) delete headers[key];
        });

        const config = {
            ...options,
            credentials: 'include',
            headers,
        };

        try {
            const response = await fetch(url, config);

            // Expired or missing access token: refresh once and retry. Safe for
            // mutations too: the security filter rejects 401 before the handler runs.
            if (response.status === 401 && !options._retry && endpoint !== '/auth/refresh') {
                if (await refreshSession()) {
                    return this.request(endpoint, { ...options, _retry: true });
                }
            }

            if (response.status === 401) {
                console.error('Unauthorized - clearing auth data');
                clearSession();

                if (window.location.pathname !== '/login') {
                    window.location.href = '/login';
                }
                throw new Error('Unauthorized');
            }

            if (!response.ok) {
                const error = await response.json().catch(() => ({ message: 'Request failed' }));
                console.error('API Error:', error);
                throw new Error(error.message || 'Request failed');
            }

            const contentType = response.headers.get('content-type');
            const contentLength = response.headers.get('content-length');

            if (response.status === 204 || contentLength === '0' || !contentType?.includes('application/json')) {
                return null;
            }

            const text = await response.text();
            if (!text || text.trim() === '') {
                return null;
            }

            return JSON.parse(text);
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    get(endpoint) {
        return this.request(endpoint, { method: 'GET' });
    }

    post(endpoint, data, isFormData = false) {
        if (isFormData) {
            return this.request(endpoint, {
                method: 'POST',
                body: data,
                headers: { 'Content-Type': undefined },
            });
        }
        return this.request(endpoint, {
            method: 'POST',
            body: data !== undefined ? JSON.stringify(data) : undefined,
        });
    }

    put(endpoint, data) {
        return this.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    }

    patch(endpoint, data) {
        return this.request(endpoint, {
            method: 'PATCH',
            body: data ? JSON.stringify(data) : undefined,
        });
    }

    delete(endpoint) {
        return this.request(endpoint, { method: 'DELETE' });
    }
}

const api = new ApiClient(API_BASE_URL);

export default api;

export const apiGet = (endpoint) => api.get(endpoint);
export const apiPost = (endpoint, data) => api.post(endpoint, data);
export const apiPut = (endpoint, data) => api.put(endpoint, data);
export const apiPatch = (endpoint, data) => api.patch(endpoint, data);
export const apiDelete = (endpoint) => api.delete(endpoint);

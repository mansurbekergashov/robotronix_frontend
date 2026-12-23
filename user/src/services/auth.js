// Authentication Service
import { API_BASE_URL } from '../config.js';
import api, { clearSession } from './api.js';

const USER_KEY = 'user';

export class AuthService {
    /** True if a session is expected; the session itself is the refresh cookie. */
    isAuthenticated() {
        return !!this.getUser();
    }

    getUser() {
        try {
            return JSON.parse(localStorage.getItem(USER_KEY));
        } catch {
            return null;
        }
    }

    /** Saves fresh profile data and tells the other components. */
    setUser(user) {
        localStorage.setItem(USER_KEY, JSON.stringify(user));
        window.dispatchEvent(new CustomEvent('userProfileUpdated', { detail: user }));
    }

    getAvatarUrl(user) {
        if (!user) return `https://ui-avatars.com/api/?name=User&background=0066ff&color=fff`;

        if (user.avatarUrl) {
            if (user.avatarUrl.startsWith('http')) {
                return user.avatarUrl;
            }
            // Add timestamp for cache busting
            const baseUrl = user.avatarUrl.startsWith('/') ? user.avatarUrl : `/${user.avatarUrl}`;
            return `${API_BASE_URL}${baseUrl}?t=${new Date().getTime()}`;
        }

        return `https://ui-avatars.com/api/?name=${encodeURIComponent(user.fullName || 'User')}&background=0066ff&color=fff`;
    }

    /** Ends the session on the server (revokes the refresh cookie) and locally. */
    async logout() {
        try {
            await api.post('/auth/logout');
        } catch { /* ignore */ }
        clearSession();
        localStorage.removeItem('userCart');
        sessionStorage.removeItem('robotronix_active_app');

        window.location.href = '/';
    }
}

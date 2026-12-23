// Profile Service — thin wrapper over the shared API client (auth, refresh, errors)
import api from './api.js';

export class ProfileService {
    getProfile() {
        return api.get('/profile');
    }

    updateProfile(data) {
        return api.put('/profile', data);
    }

    changePassword(data) {
        return api.post('/profile/change-password', data);
    }

    uploadAvatar(file) {
        const formData = new FormData();
        formData.append('file', file);
        return api.post('/profile/avatar', formData, true);
    }

    deleteAvatar() {
        return api.delete('/profile/avatar');
    }
}

/* ================================================
   FLY'IN TUNISIA - API Client
   ================================================ */

const API = {
    baseURL: 'http://localhost:3000/api',

    // Get stored auth token
    getToken() {
        return localStorage.getItem('authToken');
    },

    // Set auth token
    setToken(token) {
        localStorage.setItem('authToken', token);
    },

    // Remove auth token
    removeToken() {
        localStorage.removeItem('authToken');
    },

    // Make API request
    async request(endpoint, options = {}) {
        const url = `${API.baseURL}${endpoint}`;

        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        };

        // Add auth token if exists
        const token = API.getToken();
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }

        try {
            const response = await fetch(url, config);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Une erreur est survenue');
            }

            return data;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    },

    // HTTP Methods
    get(endpoint) {
        return API.request(endpoint, { method: 'GET' });
    },

    post(endpoint, body) {
        return API.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(body)
        });
    },

    put(endpoint, body) {
        return API.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(body)
        });
    },

    delete(endpoint) {
        return API.request(endpoint, { method: 'DELETE' });
    }
};

// ============================================
// Auth API
// ============================================
const AuthAPI = {
    async register(name, email, password, phone = '') {
        const response = await API.post('/auth/register', { name, email, password, phone });
        if (response.data?.token) {
            API.setToken(response.data.token);
            localStorage.setItem('currentUser', JSON.stringify(response.data.user));
        }
        return response;
    },

    async login(email, password) {
        const response = await API.post('/auth/login', { email, password });
        if (response.data?.token) {
            API.setToken(response.data.token);
            localStorage.setItem('currentUser', JSON.stringify(response.data.user));
        }
        return response;
    },

    async logout() {
        try {
            await API.post('/auth/logout', {});
        } catch (e) {
            // Ignore errors on logout
        }
        API.removeToken();
        localStorage.removeItem('currentUser');
    },

    async getProfile() {
        return API.get('/auth/me');
    },

    getCurrentUser() {
        const user = localStorage.getItem('currentUser');
        return user ? JSON.parse(user) : null;
    },

    isLoggedIn() {
        return !!API.getToken() && !!AuthAPI.getCurrentUser();
    }
};

// ============================================
// Flights API
// ============================================
const FlightsAPI = {
    async getAll(params = {}) {
        const query = new URLSearchParams(params).toString();
        return API.get(`/flights${query ? '?' + query : ''}`);
    },

    async getById(id) {
        return API.get(`/flights/${id}`);
    },

    async getAvailability(id, date) {
        return API.get(`/flights/${id}/availability?date=${date}`);
    }
};

// ============================================
// Reservations API
// ============================================
const ReservationsAPI = {
    async getAll(past = false) {
        return API.get(`/reservations${past ? '?past=true' : ''}`);
    },

    async create(flightId, date, time, passengers = 1, notes = '') {
        return API.post('/reservations', {
            flightId,
            date,
            time,
            passengers,
            notes
        });
    },

    async cancel(id, reason = '') {
        return API.delete(`/reservations/${id}`);
    },

    async getQRCode(id) {
        return API.get(`/reservations/${id}/qr`);
    }
};

// ============================================
// Users API
// ============================================
const UsersAPI = {
    async updateProfile(data) {
        return API.put('/users/profile', data);
    },

    async getBlacklistStatus() {
        return API.get('/users/blacklist/status');
    }
};

// Export for use in other scripts
window.API = API;
window.AuthAPI = AuthAPI;
window.FlightsAPI = FlightsAPI;
window.ReservationsAPI = ReservationsAPI;
window.UsersAPI = UsersAPI;

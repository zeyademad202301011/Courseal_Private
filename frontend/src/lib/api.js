import axios from 'axios';
class ApiClient {
    constructor() {
        Object.defineProperty(this, "client", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        this.client = axios.create({
            baseURL: '/api/v1',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            },
        });
        // Request interceptor to add auth token
        this.client.interceptors.request.use((config) => {
            const token = localStorage.getItem('auth_token');
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
                console.log('🔐 Adding token to request:', token.substring(0, 20) + '...');
            }
            else {
                console.log('⚠️ No token found in localStorage');
            }
            return config;
        }, (error) => {
            return Promise.reject(error);
        });
        // Response interceptor for error handling
        this.client.interceptors.response.use((response) => response, (error) => {
            console.log('🚨 API Error:', error.response?.status, error.response?.data);
            if (error.response?.status === 401) {
                console.log('🔒 401 Unauthorized - Token expired or invalid');
                // Token expired or invalid
                localStorage.removeItem('auth_token');
                localStorage.removeItem('user');
                // Only redirect if not already on login page
                if (window.location.pathname !== '/login') {
                    window.location.href = '/login';
                }
            }
            return Promise.reject(error);
        });
    }
    // Auth endpoints
    async register(data) {
        const response = await this.client.post('/auth/register', data);
        return response.data;
    }
    async login(data) {
        const response = await this.client.post('/auth/login', data);
        return response.data;
    }
    async logout() {
        await this.client.post('/auth/logout');
    }
    async getProfile() {
        const response = await this.client.get('/profile');
        return response.data;
    }
    async updateProfile(data) {
        const response = await this.client.put('/profile', data);
        return response.data;
    }
    async uploadProfilePhoto(photo) {
        const formData = new FormData();
        formData.append('photo', photo);
        const response = await this.client.post('/profile/photo', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    }
    async getPublicProfile(id) {
        const response = await this.client.get(`/profile/${id}`);
        return response.data;
    }
    // Course endpoints
    async getCourses(params) {
        const response = await this.client.get('/courses', { params });
        return response.data;
    }
    async getCourse(id) {
        const response = await this.client.get(`/courses/${id}`);
        return response.data;
    }
    async createCourse(data) {
        const response = await this.client.post('/courses', data, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    }
    async updateCourse(id, data) {
        const response = await this.client.put(`/courses/${id}`, data, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    }
    async deleteCourse(id) {
        await this.client.delete(`/courses/${id}`);
    }
    async enrollInCourse(courseId) {
        const response = await this.client.post(`/courses/${courseId}/enroll`);
        return response.data;
    }
    async getInstructorCourses(instructorId) {
        const params = instructorId ? { instructor_id: instructorId } : {};
        const response = await this.client.get('/courses', { params });
        return response.data;
    }
    async getFilterOptions() {
        const response = await this.client.get('/courses/filter-options');
        return response.data;
    }
    // Favorite endpoints
    async getFavorites() {
        const response = await this.client.get('/favorites');
        return response.data;
    }
    async addFavorite(courseId) {
        const response = await this.client.post('/favorites', { course_id: courseId });
        return response.data;
    }
    async removeFavorite(id) {
        await this.client.delete(`/favorites/${id}`);
    }
    // Message endpoints
    async getMessages() {
        const response = await this.client.get('/messages');
        return response.data;
    }
    async sendMessage(data) {
        const response = await this.client.post('/messages', data);
        return response.data;
    }
    // File upload endpoints
    async uploadFiles(files, type, courseId) {
        const formData = new FormData();
        files.forEach((file) => {
            formData.append('files[]', file);
        });
        formData.append('type', type);
        if (courseId) {
            formData.append('course_id', courseId);
        }
        const response = await this.client.post('/files/batch', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    }
    // Admin endpoints
    async getAdminUsers() {
        const response = await this.client.get('/admin/users');
        return response.data;
    }
    async getAdminCourses() {
        const response = await this.client.get('/admin/courses');
        return response.data;
    }
    async getAdminMessages() {
        const response = await this.client.get('/admin/messages');
        return response.data;
    }
    async getAdminFavorites() {
        const response = await this.client.get('/admin/favorites');
        return response.data;
    }
    async getAdminStats() {
        const response = await this.client.get('/admin/stats');
        return response.data;
    }
    // Enrollment endpoints
    async getEnrollments(status) {
        const params = status ? { status } : {};
        const response = await this.client.get('/enrollments', { params });
        return response.data;
    }
    async getEnrollment(id) {
        const response = await this.client.get(`/enrollments/${id}`);
        return response.data;
    }
    async getEnrollmentStats() {
        const response = await this.client.get('/enrollments/stats');
        return response.data;
    }
    // Admin delete endpoints
    async deleteUser(userId) {
        await this.client.delete(`/admin/users/${userId}`);
    }
    async deleteAdminCourse(courseId) {
        await this.client.delete(`/admin/courses/${courseId}`);
    }
    async deleteMessage(messageId) {
        await this.client.delete(`/admin/messages/${messageId}`);
    }
    async deleteFavorite(favoriteId) {
        await this.client.delete(`/admin/favorites/${favoriteId}`);
    }
    // Admin user management
    async getAdminUser(userId) {
        const response = await this.client.get(`/admin/users/${userId}`);
        return response.data;
    }
    async updateAdminUser(userId, data) {
        const response = await this.client.put(`/admin/users/${userId}`, data);
        return response.data;
    }
    async updateAdminCourse(courseId, data) {
        const response = await this.client.put(`/admin/courses/${courseId}`, data);
        return response.data;
    }
}
export const apiClient = new ApiClient();
export default apiClient;

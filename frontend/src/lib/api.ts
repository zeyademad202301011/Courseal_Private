import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { AuthResponse, ApiResponse, Course, User, Message, Favorite, Enrollment, EnrollmentStats, CreateEnrollmentData } from '@/types';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: '/api/v1',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('auth_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
          console.log('🔐 Adding token to request:', token.substring(0, 20) + '...');
        } else {
          console.log('⚠️ No token found in localStorage');
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response: AxiosResponse) => response,
      (error) => {
        console.log('🚨 API Error:', error.response?.status, error.response?.data);
        if (error.response?.status === 401) {
          console.log('🔒 401 Unauthorized - Token expired or invalid');
          // Token expired or invalid
          localStorage.removeItem('auth_token');
          localStorage.removeItem('user');
          // Only redirect if not already on login page and not an enrollment request
          const isEnrollmentRequest = error.config?.url?.includes('/enroll');
          if (window.location.pathname !== '/login' && !isEnrollmentRequest) {
            window.location.href = '/login';
          }
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async register(data: { name: string; email: string; password: string; role: string }): Promise<AuthResponse> {
    const response = await this.client.post<AuthResponse>('/auth/register', data);
    return response.data;
  }

  async login(data: { email: string; password: string }): Promise<AuthResponse> {
    const response = await this.client.post<AuthResponse>('/auth/login', data);
    return response.data;
  }

  async logout(): Promise<void> {
    await this.client.post('/auth/logout');
  }

  async getProfile(): Promise<ApiResponse<any>> {
    const response = await this.client.get<ApiResponse<any>>('/profile');
    return response.data;
  }

  async updateProfile(data: any): Promise<ApiResponse<any>> {
    const response = await this.client.put<ApiResponse<any>>('/profile', data);
    return response.data;
  }

  async uploadProfilePhoto(photo: File): Promise<ApiResponse<any>> {
    const formData = new FormData();
    formData.append('photo', photo);

    const response = await this.client.post<ApiResponse<any>>('/profile/photo', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }

  async getPublicProfile(id: string): Promise<ApiResponse<any>> {
    const response = await this.client.get<ApiResponse<any>>(`/profile/${id}`);
    return response.data;
  }

  // Course endpoints
  async getCourses(params?: Record<string, any>): Promise<ApiResponse<Course[]>> {
    const response = await this.client.get<ApiResponse<Course[]>>('/courses', { params });
    return response.data;
  }

  async getCourse(id: string): Promise<ApiResponse<Course>> {
    const response = await this.client.get<ApiResponse<Course>>(`/courses/${id}`);
    return response.data;
  }

  async createCourse(data: FormData): Promise<ApiResponse<Course>> {
    const response = await this.client.post<ApiResponse<Course>>('/courses', data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }

  async updateCourse(id: string, data: FormData): Promise<ApiResponse<Course>> {
    const response = await this.client.put<ApiResponse<Course>>(`/courses/${id}`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }

  async deleteCourse(id: string): Promise<void> {
    await this.client.delete(`/courses/${id}`);
  }

  async enrollInCourse(courseId: string): Promise<ApiResponse<Enrollment>> {
    const response = await this.client.post<ApiResponse<Enrollment>>(`/courses/${courseId}/enroll`);
    return response.data;
  }

  async getInstructorCourses(instructorId?: string): Promise<ApiResponse<Course[]>> {
    const params = instructorId ? { instructor_id: instructorId } : {};
    const response = await this.client.get<ApiResponse<Course[]>>('/courses', { params });
    return response.data;
  }

  async getFilterOptions(): Promise<ApiResponse<any>> {
    const response = await this.client.get<ApiResponse<any>>('/courses/filter-options');
    return response.data;
  }

  // Favorite endpoints
  async getFavorites(): Promise<ApiResponse<any[]>> {
    const response = await this.client.get<ApiResponse<any[]>>('/favorites');
    return response.data;
  }

  async addFavorite(courseId: string): Promise<ApiResponse<any>> {
    const response = await this.client.post<ApiResponse<any>>('/favorites', { course_id: courseId });
    return response.data;
  }

  async removeFavorite(id: string): Promise<void> {
    await this.client.delete(`/favorites/${id}`);
  }

  // Message endpoints
  async getMessages(): Promise<ApiResponse<any[]>> {
    const response = await this.client.get<ApiResponse<any[]>>('/messages');
    return response.data;
  }

  async sendMessage(data: { receiver_id: string; course_id?: string; content: string }): Promise<ApiResponse<any>> {
    const response = await this.client.post<ApiResponse<any>>('/messages', data);
    return response.data;
  }

  // File upload endpoints
  async uploadFiles(files: File[], type: string, courseId?: string): Promise<ApiResponse<string[]>> {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append('files[]', file);
    });
    formData.append('type', type);
    if (courseId) {
      formData.append('course_id', courseId);
    }

    const response = await this.client.post<ApiResponse<string[]>>('/files/batch', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }

  // Admin endpoints
  async getAdminUsers(): Promise<ApiResponse<User[]>> {
    const response = await this.client.get<ApiResponse<User[]>>('/admin/users');
    return response.data;
  }

  async getAdminCourses(): Promise<ApiResponse<Course[]>> {
    const response = await this.client.get<ApiResponse<Course[]>>('/admin/courses');
    return response.data;
  }

  async getAdminMessages(): Promise<ApiResponse<Message[]>> {
    const response = await this.client.get<ApiResponse<Message[]>>('/admin/messages');
    return response.data;
  }

  async getAdminFavorites(): Promise<ApiResponse<Favorite[]>> {
    const response = await this.client.get<ApiResponse<Favorite[]>>('/admin/favorites');
    return response.data;
  }

  async getAdminStats(): Promise<ApiResponse<any>> {
    const response = await this.client.get<ApiResponse<any>>('/admin/stats');
    return response.data;
  }

  // Enrollment endpoints
  async getEnrollments(status?: string): Promise<ApiResponse<Enrollment[]>> {
    const params = status ? { status } : {};
    const response = await this.client.get<ApiResponse<Enrollment[]>>('/enrollments', { params });
    return response.data;
  }

  async getEnrollment(id: string): Promise<ApiResponse<Enrollment>> {
    const response = await this.client.get<ApiResponse<Enrollment>>(`/enrollments/${id}`);
    return response.data;
  }

  async getEnrollmentStats(): Promise<ApiResponse<EnrollmentStats>> {
    const response = await this.client.get<ApiResponse<EnrollmentStats>>('/enrollments/stats');
    return response.data;
  }

  // Admin delete endpoints
  async deleteUser(userId: string): Promise<void> {
    await this.client.delete(`/admin/users/${userId}`);
  }

  async deleteAdminCourse(courseId: string): Promise<void> {
    await this.client.delete(`/admin/courses/${courseId}`);
  }

  async deleteMessage(messageId: string): Promise<void> {
    await this.client.delete(`/admin/messages/${messageId}`);
  }

  async deleteFavorite(favoriteId: string): Promise<void> {
    await this.client.delete(`/admin/favorites/${favoriteId}`);
  }

  // Admin user management
  async getAdminUser(userId: string): Promise<ApiResponse<User>> {
    const response = await this.client.get<ApiResponse<User>>(`/admin/users/${userId}`);
    return response.data;
  }

  async updateAdminUser(userId: string, data: Partial<User>): Promise<ApiResponse<User>> {
    const response = await this.client.put<ApiResponse<User>>(`/admin/users/${userId}`, data);
    return response.data;
  }

  async updateAdminCourse(courseId: string, data: Partial<Course>): Promise<ApiResponse<Course>> {
    const response = await this.client.put<ApiResponse<Course>>(`/admin/courses/${courseId}`, data);
    return response.data;
  }

  // Live Session endpoints
  async getLiveSessions(): Promise<ApiResponse<any[]>> {
    const response = await this.client.get<ApiResponse<any[]>>('/live-sessions');
    return response.data;
  }

  async getUpcomingLiveSessions(): Promise<ApiResponse<any[]>> {
    const response = await this.client.get<ApiResponse<any[]>>('/live-sessions/upcoming');
    return response.data;
  }

  async getPastLiveSessions(): Promise<ApiResponse<any[]>> {
    const response = await this.client.get<ApiResponse<any[]>>('/live-sessions/past');
    return response.data;
  }

  async registerForLiveSession(sessionId: string): Promise<ApiResponse<any>> {
    const response = await this.client.post<ApiResponse<any>>(`/live-sessions/${sessionId}/register`);
    return response.data;
  }

  async getMyLiveSessionRegistrations(): Promise<ApiResponse<any[]>> {
    const response = await this.client.get<ApiResponse<any[]>>('/live-sessions/my-registrations');
    return response.data;
  }

  async joinLiveSession(sessionId: string): Promise<ApiResponse<any>> {
    const response = await this.client.post<ApiResponse<any>>(`/live-sessions/${sessionId}/join`);
    return response.data;
  }

  // Course Content endpoints
  async getCourseContent(courseId: string): Promise<ApiResponse<any>> {
    const response = await this.client.get<ApiResponse<any>>(`/courses/${courseId}/content`);
    return response.data;
  }

  async getCourseModules(courseId: string): Promise<ApiResponse<any[]>> {
    const response = await this.client.get<ApiResponse<any[]>>(`/courses/${courseId}/modules`);
    return response.data;
  }

  async getModuleLessons(courseId: string, moduleId: string): Promise<ApiResponse<any[]>> {
    const response = await this.client.get<ApiResponse<any[]>>(`/courses/${courseId}/modules/${moduleId}/lessons`);
    return response.data;
  }

  async getLesson(courseId: string, lessonId: string): Promise<ApiResponse<any>> {
    const response = await this.client.get<ApiResponse<any>>(`/courses/${courseId}/lessons/${lessonId}`);
    return response.data;
  }

  async getQuiz(courseId: string, quizId: string): Promise<ApiResponse<any>> {
    const response = await this.client.get<ApiResponse<any>>(`/courses/${courseId}/quizzes/${quizId}`);
    return response.data;
  }

  async updateLessonProgress(courseId: string, lessonId: string, progressData: {
    is_completed: boolean;
    progress_percentage: number;
  }): Promise<ApiResponse<any>> {
    const response = await this.client.post<ApiResponse<any>>(`/courses/${courseId}/lessons/${lessonId}/progress`, progressData);
    return response.data;
  }

  async getUserProgress(courseId: string): Promise<ApiResponse<any[]>> {
    const response = await this.client.get<ApiResponse<any[]>>(`/courses/${courseId}/progress`);
    return response.data;
  }
}

export const apiClient = new ApiClient();
export default apiClient;


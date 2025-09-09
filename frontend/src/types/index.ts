export interface User {
  _id: string;
  id?: string; // For compatibility with Eloquent models
  name: string;
  email: string;
  role: 'student' | 'instructor' | 'institution' | 'admin';
  companyRole?: string; // New field for admin company role
  email_verified_at?: string;
  created_at: string;
  updated_at: string;
  // Extended profile fields
  title?: string;
  phone?: string;
  location?: string;
  bio?: string;
  linkedin?: string;
  github?: string;
  website?: string;
  profilePhoto?: string;
  avatar?: string; // For course platform
  skills?: Skill[];
  experiences?: Experience[];
  education?: Education[];
  certificates?: Certificate[];
  projects?: Project[];
}

export interface Skill {
  id: string;
  name: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  linkedExperience?: string;
  certificate?: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  field: string;
  startDate: string;
  endDate: string;
  current: boolean;
}

export interface Certificate {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  url?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  url?: string;
  githubUrl?: string;
  image?: string;
}

export interface Course {
  _id: string;
  id?: string; // For compatibility with Eloquent models
  title: string;
  description: string;
  longDescription: string;
  category: string;
  difficulty: string;
  price: number;
  instructor: {
    _id: string;
    name: string;
    avatar?: string;
    bio?: string;
    rating?: number;
    studentCount?: number;
    courseCount?: number;
  };
  thumbnail?: string;
  rating: number;
  studentCount: number;
  duration: number;
  language: string;
  modules: Module[];
  requirements: string[];
  learningOutcomes: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Module {
  _id: string;
  title: string;
  description: string;
  lessons: Lesson[];
  duration: number;
}

export interface Lesson {
  _id: string;
  title: string;
  content_type: string;
  content_url: string;
  duration: number;
  isCompleted?: boolean;
}

export interface Enrollment {
  _id: string;
  course_id: string;
  student_id: string;
  enrollment_date: string;
  status: 'active' | 'completed' | 'paused';
  progress_percentage: number;
  last_accessed?: string;
  completion_date?: string;
  course?: Course;
  student?: User;
}

export interface Favorite {
  _id: string;
  id?: string; // For compatibility with Eloquent models
  user_id: string;
  course_id: string;
  created_at: string;
  course?: Course; // populated when fetching favorites
  user?: User; // populated when fetching favorites
}

export interface Message {
  _id: string;
  id?: string; // For compatibility with Eloquent models
  sender_id: string;
  receiver_id: string;
  course_id?: string;
  content: string;
  created_at: string;
  read_at?: string; // When the message was read
  sender?: User; // populated when fetching messages
  receiver?: User;
  course?: Course;
}

export interface FileUpload {
  file: File;
  type: 'resume' | 'logo' | 'image';
  course_id?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface CourseFilters {
  search?: string;
  category?: string;
  difficulty?: string;
  language?: string;
  minPrice?: number;
  maxPrice?: number;
}

export interface CreateCourseData {
  title: string;
  description: string;
  longDescription: string;
  category: string;
  difficulty: string;
  price: number;
  language: string;
  requirements: string[];
  learningOutcomes: string[];
  modules: Module[];
  thumbnail?: File;
}

export interface JobApplication {
  _id: string;
  job_id: string;
  applicant_id: string;
  employer_id: string;
  status: 'pending' | 'reviewed' | 'shortlisted' | 'interviewed' | 'accepted' | 'rejected' | 'withdrawn';
  cover_letter: string;
  resume_url: string;
  applied_at: string;
  reviewed_at?: string;
  interview_date?: string;
  notes?: string;
  rejection_reason?: string;
  course?: Course;
  applicant?: User;
  employer?: User;
}

export interface EnrollmentStats {
  total_enrollments: number;
  active_enrollments: number;
  completed_enrollments: number;
  pending_enrollments: number;
  rejected_enrollments: number;
}

export interface CreateEnrollmentData {
  course_id: string;
}

export interface UpdateApplicationStatusData {
  status: 'pending' | 'reviewed' | 'shortlisted' | 'interviewed' | 'accepted' | 'rejected';
  notes?: string;
  interview_date?: string;
  rejection_reason?: string;
}


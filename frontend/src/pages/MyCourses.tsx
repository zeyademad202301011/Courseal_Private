import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { BookOpen, Play, CheckCircle, Clock, Star, Users, Plus } from 'lucide-react';
import { apiClient } from '@/lib/api';
import { useAuthStore } from '@/stores/authStore';
import LoadingSpinner from '@/components/LoadingSpinner';

interface Course {
  _id: string;
  title: string;
  description: string;
  category: string;
  difficulty: string;
  price: number;
  instructor: {
    name: string;
    avatar?: string;
  };
  thumbnail?: string;
  rating: number;
  studentCount: number;
  duration: number;
  language: string;
  progress?: number;
  enrollmentDate?: string;
  lastAccessed?: string;
}

const MyCourses: React.FC = () => {
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState<'enrolled' | 'created'>('enrolled');

  // Fetch enrolled courses (for students)
  const { data: enrolledCourses = [], isLoading: enrolledLoading } = useQuery({
          queryKey: ['enrolled-courses'],
      queryFn: async () => {
        const response = await apiClient.getEnrollments();
        return response.data || [];
      },
    enabled: user?.role === 'student',
  });

  // Fetch created courses (for instructors)
  const { data: createdCourses = [], isLoading: createdLoading } = useQuery({
          queryKey: ['created-courses'],
      queryFn: async () => {
        const response = await apiClient.getInstructorCourses(user?._id);
        return response.data || [];
      },
    enabled: user?.role === 'instructor',
  });

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'text-green-600 dark:text-green-400';
    if (progress >= 50) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-blue-600 dark:text-blue-400';
  };

  const getDifficultyColor = (difficulty: string) => {
    if (!difficulty) {
      return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
    
    switch (difficulty.toLowerCase()) {
      case 'beginner':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'advanced':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">My Courses</h1>
              <p className="text-gray-600 dark:text-gray-400">
                {user?.role === 'instructor' 
                  ? 'Manage your created courses and track student progress'
                  : 'Continue learning from where you left off'
                }
              </p>
            </div>
            {user?.role === 'instructor' && (
              <Link
                to="/create-course"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium flex items-center"
              >
                <Plus className="w-5 h-5 mr-2" />
                Create Course
              </Link>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex space-x-8">
              {user?.role === 'student' && (
                <button
                  onClick={() => setActiveTab('enrolled')}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'enrolled'
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                  }`}
                >
                  Enrolled Courses
                </button>
              )}
              {user?.role === 'instructor' && (
                <button
                  onClick={() => setActiveTab('created')}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'created'
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                  }`}
                >
                  Created Courses
                </button>
              )}
            </nav>
          </div>
        </div>

        {/* Course Grid */}
        <div>
          {activeTab === 'enrolled' && (
            <div>
              {enrolledLoading ? (
                <div className="flex justify-center py-12">
                  <LoadingSpinner size="lg" />
                </div>
              ) : enrolledCourses.length === 0 ? (
                <div className="text-center py-12">
                  <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No enrolled courses</h3>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    Start your learning journey by enrolling in a course.
                  </p>
                  <Link
                    to="/courses"
                    className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                  >
                    Browse Courses
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {enrolledCourses.map((enrollment: any, index: number) => {
                    const course = enrollment.course;
                    if (!course) return null;
                    
                    return (
                      <div key={enrollment._id ? `${enrollment._id}-${index}` : `enrollment-${index}`} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
                        {/* Course Thumbnail */}
                        <div className="relative h-48 bg-gray-200 dark:bg-gray-700 overflow-hidden">
                          {course.thumbnail ? (
                            <img
                              src={course.thumbnail}
                              alt={course.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <BookOpen className="h-12 w-12 text-gray-400" />
                            </div>
                          )}
                          
                          {/* Progress Overlay */}
                          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                            <div className="text-center text-white">
                              <div className="text-2xl font-bold">{enrollment.progress_percentage || 0}%</div>
                              <div className="text-sm">Complete</div>
                            </div>
                          </div>

                          {/* Continue Button */}
                          <div className="absolute bottom-3 left-3 right-3">
                            <Link
                              to={`/courses/${(course as any)._id ?? (course as any).id}/content`}
                              className="w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-3 py-2 rounded-md text-sm font-medium flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700"
                            >
                              <Play className="w-4 h-4 mr-1" />
                              Continue
                            </Link>
                          </div>
                        </div>

                        {/* Course Content */}
                        <div className="p-4">
                          <div className="text-xs text-blue-600 dark:text-blue-400 font-medium mb-2">
                            {course.category}
                          </div>
                          
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                            {course.title}
                          </h3>
                          
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                            {course.description}
                          </p>

                          {/* Progress Bar */}
                          <div className="mb-4">
                            <div className="flex items-center justify-between text-sm mb-1">
                              <span className="text-gray-600 dark:text-gray-400">Progress</span>
                              <span className={`font-medium ${getProgressColor(enrollment.progress_percentage || 0)}`}>
                                {enrollment.progress_percentage || 0}%
                              </span>
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                              <div
                                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${enrollment.progress_percentage || 0}%` }}
                              />
                            </div>
                          </div>

                          {/* Course Stats */}
                          <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                            <div className="flex items-center">
                              <Clock className="w-4 h-4 mr-1" />
                              <span>{formatDuration(course.duration)}</span>
                            </div>
                            <div className="flex items-center">
                              <Star className="w-4 h-4 text-yellow-400 mr-1" />
                              <span>{(course.rating || 0).toFixed(1)}</span>
                            </div>
                            <span className={`px-2 py-1 rounded-md text-xs font-medium ${getDifficultyColor(course.difficulty)}`}>
                              {course.difficulty || 'Unknown'}
                            </span>
                          </div>

                          {/* Enrollment Date */}
                          {enrollment.enrollment_date && (
                            <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                              <span className="text-xs text-gray-500 dark:text-gray-400">
                                Enrolled: {formatDate(enrollment.enrollment_date)}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'created' && (
            <div>
              {createdLoading ? (
                <div className="flex justify-center py-12">
                  <LoadingSpinner size="lg" />
                </div>
              ) : createdCourses.length === 0 ? (
                <div className="text-center py-12">
                  <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No courses created yet</h3>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    Start sharing your knowledge by creating your first course.
                  </p>
                  <Link
                    to="/create-course"
                    className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                  >
                    Create Your First Course
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {createdCourses.map((course: Course, index: number) => (
                    <div key={course._id ? `${course._id}-${index}` : `course-${index}`} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
                      {/* Course Thumbnail */}
                      <div className="relative h-48 bg-gray-200 dark:bg-gray-700 overflow-hidden">
                        {course.thumbnail ? (
                          <img
                            src={course.thumbnail}
                            alt={course.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <BookOpen className="h-12 w-12 text-gray-400" />
                          </div>
                        )}
                        
                        {/* Edit Button */}
                        <div className="absolute top-3 right-3">
                          <Link
                            to={`/courses/${course._id}/edit`}
                            className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-3 py-1 rounded-md text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700"
                          >
                            Edit
                          </Link>
                        </div>
                      </div>

                      {/* Course Content */}
                      <div className="p-4">
                        <div className="text-xs text-blue-600 dark:text-blue-400 font-medium mb-2">
                          {course.category}
                        </div>
                        
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                          {course.title}
                        </h3>
                        
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                          {course.description}
                        </p>

                        {/* Course Stats */}
                        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                          <div className="flex items-center">
                            <Users className="w-4 h-4 mr-1" />
                            <span>{(course.studentCount || 0).toLocaleString()} students</span>
                          </div>
                          <div className="flex items-center">
                            <Star className="w-4 h-4 text-yellow-400 mr-1" />
                            <span>{(course.rating || 0).toFixed(1)}</span>
                          </div>
                          <span className={`px-2 py-1 rounded-md text-xs font-medium ${getDifficultyColor(course.difficulty)}`}>
                            {course.difficulty || 'Unknown'}
                          </span>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex space-x-2">
                          <Link
                            to={`/courses/${course._id}`}
                            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-md text-sm font-medium text-center"
                          >
                            View Course
                          </Link>
                          <Link
                            to={`/courses/${course._id}/analytics`}
                            className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-3 py-2 rounded-md text-sm font-medium text-center hover:bg-gray-200 dark:hover:bg-gray-600"
                          >
                            Analytics
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyCourses;

import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { BookOpen, Play, CheckCircle, Clock, Star, Calendar, TrendingUp } from 'lucide-react';
import { apiClient } from '@/lib/api';
import { Enrollment } from '@/types';
import LoadingSpinner from '@/components/LoadingSpinner';

const Enrollments: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'active' | 'completed'>('all');

  // Fetch enrollments
  const { data: enrollments = [], isLoading } = useQuery({
    queryKey: ['enrollments'],
    queryFn: async () => {
      const response = await apiClient.getEnrollments();
              return response.data || [];
    },
  });

  const filteredEnrollments = enrollments.filter((enrollment: Enrollment) => {
    if (!enrollment.course) return false; // Skip enrollments without course data
    if (activeFilter === 'all') return true;
    if (activeFilter === 'active') return enrollment.status === 'active';
    if (activeFilter === 'completed') return enrollment.status === 'completed';
    return true;
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'paused':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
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

  const stats = {
    total: enrollments.length,
    active: enrollments.filter((e: Enrollment) => e.status === 'active').length,
    completed: enrollments.filter((e: Enrollment) => e.status === 'completed').length,
    averageProgress: enrollments.length > 0 
      ? Math.round(enrollments.reduce((sum: number, e: Enrollment) => sum + e.progress_percentage, 0) / enrollments.length)
      : 0
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">My Enrollments</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Track your learning progress and manage your course enrollments
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Courses</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                <Play className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.active}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                <CheckCircle className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Completed</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.completed}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-lg">
                <TrendingUp className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg Progress</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.averageProgress}%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <div className="flex space-x-4">
            {[
              { key: 'all', label: 'All Courses' },
              { key: 'active', label: 'Active' },
              { key: 'completed', label: 'Completed' }
            ].map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key as any)}
                className={`px-4 py-2 rounded-md font-medium text-sm ${
                  activeFilter === filter.key
                    ? 'bg-blue-600 text-white'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Enrollments List */}
        <div>
          {isLoading ? (
            <div className="flex justify-center py-12">
              <LoadingSpinner size="lg" />
            </div>
          ) : filteredEnrollments.length === 0 ? (
            <div className="text-center py-12">
              <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">
                {activeFilter === 'all' ? 'No enrollments yet' : `No ${activeFilter} courses`}
              </h3>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {activeFilter === 'all' 
                  ? 'Start your learning journey by enrolling in a course.'
                  : `You don't have any ${activeFilter} courses at the moment.`
                }
              </p>
              {activeFilter === 'all' && (
                <Link
                  to="/courses"
                  className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                >
                  Browse Courses
                </Link>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredEnrollments.map((enrollment: Enrollment, index: number) => {
                // Skip enrollments without course data
                if (!enrollment.course) {
                  return null;
                }
                
                return (
                <div key={enrollment._id ? `${enrollment._id}-${index}` : `enrollment-${index}`} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                  <div className="flex items-start space-x-4">
                    {/* Course Thumbnail */}
                    <div className="flex-shrink-0">
                      <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden">
                        {enrollment.course.thumbnail ? (
                          <img
                            src={enrollment.course.thumbnail}
                            alt={enrollment.course.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <BookOpen className="h-8 w-8 text-gray-400" />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Course Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                              {enrollment.course.category}
                            </span>
                            <span className={`px-2 py-1 rounded-md text-xs font-medium ${getDifficultyColor(enrollment.course.difficulty)}`}>
                              {enrollment.course.difficulty || 'Unknown'}
                            </span>
                            <span className={`px-2 py-1 rounded-md text-xs font-medium ${getStatusColor(enrollment.status)}`}>
                              {enrollment.status}
                            </span>
                          </div>
                          
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                            {enrollment.course.title}
                          </h3>
                          
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                            {enrollment.course.description}
                          </p>

                          {/* Instructor */}
                          <div className="flex items-center mb-4">
                            {enrollment.course.instructor?.avatar ? (
                              <img
                                src={enrollment.course.instructor?.avatar}
                                alt={enrollment.course.instructor?.name || 'Instructor'}
                                className="w-6 h-6 rounded-full mr-2"
                              />
                            ) : (
                              <div className="w-6 h-6 bg-gray-300 dark:bg-gray-600 rounded-full mr-2 flex items-center justify-center">
                                <span className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                                  {(enrollment.course.instructor?.name || 'U').charAt(0).toUpperCase()}
                                </span>
                              </div>
                            )}
                            <span className="text-sm text-gray-700 dark:text-gray-300">
                              {enrollment.course.instructor?.name || 'Unknown Instructor'}
                            </span>
                          </div>

                          {/* Progress */}
                          <div className="mb-4">
                            <div className="flex items-center justify-between text-sm mb-1">
                              <span className="text-gray-600 dark:text-gray-400">Progress</span>
                              <span className={`font-medium ${getProgressColor(enrollment.progress_percentage)}`}>
                                {enrollment.progress_percentage}%
                              </span>
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                              <div
                                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${enrollment.progress_percentage}%` }}
                              />
                            </div>
                          </div>

                          {/* Dates */}
                          <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
                            <div className="flex items-center">
                              <Calendar className="w-4 h-4 mr-1" />
                              <span>Enrolled: {formatDate(enrollment.enrollment_date)}</span>
                            </div>
                            {enrollment.last_accessed && (
                              <div className="flex items-center">
                                <Clock className="w-4 h-4 mr-1" />
                                <span>Last accessed: {formatDate(enrollment.last_accessed)}</span>
                              </div>
                            )}
                            {enrollment.completion_date && (
                              <div className="flex items-center">
                                <CheckCircle className="w-4 h-4 mr-1" />
                                <span>Completed: {formatDate(enrollment.completion_date)}</span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Action Button */}
                        <div className="flex-shrink-0 ml-4">
                          {(() => {
                            const courseId = (enrollment.course as any)?._id || (enrollment.course as any)?.id;
                            const actionContent = enrollment.status === 'completed' ? (
                              <>
                                <CheckCircle className="w-4 h-4 mr-1" />
                                Review
                              </>
                            ) : (
                              <>
                                <Play className="w-4 h-4 mr-1" />
                                Continue
                              </>
                            );

                            if (courseId) {
                              // Link to course detail if we have a valid ID
                              return (
                                <Link
                                  to={`/courses/${courseId}`}
                                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium flex items-center"
                                >
                                  {actionContent}
                                </Link>
                              );
                            }

                            // Fallback: no course id available → render disabled button
                            return (
                              <button
                                type="button"
                                disabled
                                className="bg-gray-300 dark:bg-gray-700 text-gray-600 dark:text-gray-400 cursor-not-allowed px-4 py-2 rounded-md text-sm font-medium flex items-center"
                                aria-disabled="true"
                                title="Course is unavailable"
                              >
                                {actionContent}
                              </button>
                            );
                          })()}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Enrollments;

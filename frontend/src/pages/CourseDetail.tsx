import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Star, Users, Clock, DollarSign, BookOpen, Play, CheckCircle, MessageCircle, Share2, Heart } from 'lucide-react';
import apiClient from '@/lib/api';
import { useAuthStore } from '@/stores/authStore';
import LoadingSpinner from '@/components/LoadingSpinner';

interface Course {
  _id?: string;
  id?: string;
  title: string;
  description: string;
  long_description?: string;
  category: string;
  difficulty_level?: string;
  difficulty?: string; // Support both field names
  price: number;
  instructor: {
    _id: string;
    name: string;
    avatar?: string;
    bio?: string;
    rating?: number;
    student_count?: number;
    course_count?: number;
    studentCount?: number;
    courseCount?: number;
  };
  thumbnail?: string;
  rating: number;
  enrollment_count?: number;
  student_count?: number;
  duration: number;
  language: string;
  modules: Module[];
  prerequisites?: string[];
  learning_objectives?: string[];
  is_enrolled?: boolean;
  learningOutcomes?: string[]; // Support both field names
  requirements?: string[]; // Support both field names
  createdAt: string;
  enrollment_date?: string;
  progress?: number;
}

interface Module {
  _id: string;
  title: string;
  description: string;
  lessons: Lesson[];
  duration: number;
}

interface Lesson {
  _id: string;
  title: string;
  content_type: string;
  duration: number;
  isCompleted?: boolean;
}

const CourseDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user, isAuthenticated } = useAuthStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'curriculum' | 'reviews' | 'instructor'>('overview');

  // Fetch course details
  const { data: course, isLoading, error } = useQuery({
    queryKey: ['course', id],
    queryFn: async () => {
      const response = await apiClient.getCourse(id);
      console.log('Course API response:', response);
      return response.data; // This should be the course data
    },
    enabled: !!id,
  });

  // Enroll mutation
  const enrollMutation = useMutation({
    mutationFn: async () => {
      const response = await apiClient.enrollInCourse(id);
      return response.data;
    },
    onSuccess: (data) => {
      console.log('✅ Enrollment successful:', data);
      queryClient.invalidateQueries({ queryKey: ['course', id] });
      queryClient.invalidateQueries({ queryKey: ['enrollments'] });
      // Show success message
      alert('Successfully enrolled in course!');
      // Navigate to enrollments page instead of non-existent learn page
      navigate('/enrollments');
    },
    onError: (error: any) => {
      console.error('❌ Enrollment failed:', error);
      const errorMessage = error.response?.data?.message || 'Failed to enroll in course. Please try again.';
      
      // Check if it's a role issue
      if (error.response?.status === 403) {
        alert('Only students can enroll in courses. Please contact support if you believe this is an error.');
      } else if (error.response?.status === 401) {
        alert('Please log in again to enroll in courses.');
        navigate('/login');
      } else if (error.response?.status === 400 && errorMessage.includes('Already enrolled')) {
        // Handle already enrolled case - refresh the course data to update is_enrolled status
        queryClient.invalidateQueries({ queryKey: ['course', id] });
        alert('You are already enrolled in this course! Redirecting to your courses...');
        navigate('/enrollments');
      } else {
        alert(errorMessage);
      }
    },
  });

  const handleEnroll = () => {
    console.log('🎯 Enrollment clicked - isAuthenticated:', isAuthenticated, 'user:', user);
    
    if (!isAuthenticated) {
      console.log('🚫 Not authenticated, redirecting to login');
      navigate('/login');
      return;
    }
    
    if (!user) {
      console.log('🚫 No user data, redirecting to login');
      navigate('/login');
      return;
    }
    
    if (user.role !== 'student') {
      console.log('🚫 User is not a student, role:', user.role);
      alert('Only students can enroll in courses. Your current role is: ' + user.role);
      return;
    }
    
    console.log('✅ User authenticated, proceeding with enrollment');
    enrollMutation.mutate();
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const formatPrice = (price: number) => {
    if (price === 0) return 'Free';
    return `$${price}`;
  };

  const getDifficultyColor = (difficulty: string) => {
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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">Course not found</h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            The course you're looking for doesn't exist or has been removed.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Course Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Course Info */}
            <div className="lg:col-span-2">
              <div className="text-sm text-blue-600 dark:text-blue-400 font-medium mb-2">
                {course.category}
              </div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                {course.title}
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                {course.description}
              </p>

              {/* Course Stats */}
              <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400 mb-6">
                <div className="flex items-center">
                  <Star className="w-4 h-4 text-yellow-400 mr-1" />
                  <span>{(course.rating || 0).toFixed(1)}</span>
                </div>
                <div className="flex items-center">
                  <Users className="w-4 h-4 mr-1" />
                  <span>{(course.student_count || course.enrollment_count || 0).toLocaleString()} students enrolled</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  <span>{formatDuration(course.duration || 0)}</span>
                </div>
                <div className="flex items-center">
                  <span className={`px-2 py-1 rounded-md text-xs font-medium ${getDifficultyColor(course.difficulty_level || course.difficulty || 'beginner')}`}>
                    {course.difficulty_level || course.difficulty || 'Beginner'}
                  </span>
                </div>
              </div>

              {/* Instructor */}
              {course.instructor && (
                <div className="flex items-center">
                  {course.instructor.avatar ? (
                    <img
                      src={course.instructor.avatar}
                      alt={course.instructor.name || 'Instructor'}
                      className="w-12 h-12 rounded-full mr-3"
                    />
                  ) : (
                    <div className="w-12 h-12 bg-gray-300 dark:bg-gray-600 rounded-full mr-3 flex items-center justify-center">
                      <span className="text-lg text-gray-600 dark:text-gray-400 font-medium">
                        {(course.instructor.name || 'I').charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Created by</p>
                    <p className="font-medium text-gray-900 dark:text-white">{course.instructor.name || 'Unknown Instructor'}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Course Card */}
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-6 sticky top-4">
                {/* Course Thumbnail */}
                <div className="relative h-48 bg-gray-200 dark:bg-gray-700 rounded-lg mb-4 overflow-hidden">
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
                  <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
                    <Play className="h-8 w-8 text-white" />
                  </div>
                </div>

                {/* Price */}
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  {formatPrice(course.price)}
                </div>

                {/* Enroll Button */}
                {course.is_enrolled ? (
                  <button
                    onClick={() => {
                      const courseId = course.id || course._id;
                      console.log('Continue Learning clicked - courseId:', courseId);
                      console.log('Navigating to:', `/courses/${courseId}/content`);
                      navigate(`/courses/${courseId}/content`);
                    }}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg mb-4 flex items-center justify-center"
                  >
                    <CheckCircle className="w-5 h-5 mr-2" />
                    Continue Learning
                  </button>
                ) : (
                  <div className="space-y-2">
                    <button
                      onClick={handleEnroll}
                      disabled={enrollMutation.isPending}
                      className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-3 px-4 rounded-lg mb-4 flex items-center justify-center"
                    >
                      {enrollMutation.isPending ? (
                        <LoadingSpinner size="sm" className="mr-2" />
                      ) : (
                        <BookOpen className="w-5 h-5 mr-2" />
                      )}
                      {enrollMutation.isPending ? 'Enrolling...' : 'Enroll Now'}
                    </button>
                    
                    {/* Test button to verify routing */}
                    <button
                      onClick={() => {
                        // Use a course that has content (React course)
                        const courseId = '68bceab19ff9bf8b8502e3d2';
                        console.log('Test Continue Learning clicked - courseId:', courseId);
                        console.log('Navigating to:', `/courses/${courseId}/content`);
                        navigate(`/courses/${courseId}/content`);
                      }}
                      className="w-full bg-yellow-600 hover:bg-yellow-700 text-white font-medium py-3 px-4 rounded-lg mb-4 flex items-center justify-center"
                    >
                      <CheckCircle className="w-5 h-5 mr-2" />
                      Test Continue Learning (React Course)
                    </button>
                  </div>
                )}

                {/* Save and Share Buttons */}
                <div className="flex gap-2 mb-4">
                  <button
                    onClick={() => {
                      // Save to favorites functionality
                      if (!isAuthenticated) {
                        navigate('/login');
                        return;
                      }
                      alert('Course saved to favorites!');
                    }}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium py-2 px-4 rounded-lg flex items-center justify-center"
                  >
                    <Heart className="w-4 h-4 mr-2" />
                    Save
                  </button>
                  <button
                    onClick={() => {
                      // Share functionality
                      if (navigator.share) {
                        navigator.share({
                          title: course.title,
                          text: course.description,
                          url: window.location.href,
                        });
                      } else {
                        // Fallback: copy to clipboard
                        navigator.clipboard.writeText(window.location.href);
                        alert('Course link copied to clipboard!');
                      }
                    }}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium py-2 px-4 rounded-lg flex items-center justify-center"
                  >
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </button>
                </div>

                {/* Course Includes */}
                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                  <h4 className="font-medium text-gray-900 dark:text-white mb-3">This course includes:</h4>
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <li className="flex items-center">
                      <Clock className="w-4 h-4 mr-2" />
                      {formatDuration(course.duration)} of content
                    </li>
                    <li className="flex items-center">
                      <Play className="w-4 h-4 mr-2" />
                      {course.modules?.reduce((total, module) => total + module.lessons?.length || 0, 0) || 0} lessons
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Certificate of completion
                    </li>
                    <li className="flex items-center">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Access to course discussions
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="border-b border-gray-200 dark:border-gray-700 mb-8">
          <nav className="flex space-x-8">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'curriculum', label: 'Curriculum' },
              { id: 'reviews', label: 'Reviews' },
              { id: 'instructor', label: 'Instructor' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="min-h-96">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">About this course</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                  {course.long_description || course.description}
                </p>

                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">What you'll learn</h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                  {(course.learning_objectives || course.learningOutcomes || []).map((outcome, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600 dark:text-gray-400">{outcome}</span>
                    </li>
                  ))}
                </ul>

                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Requirements</h4>
                <ul className="space-y-2 mb-6">
                  {(course.prerequisites || course.requirements || []).map((requirement, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-gray-400 rounded-full mr-3 mt-2 flex-shrink-0" />
                      <span className="text-gray-600 dark:text-gray-400">{requirement}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-1">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Course Features</h4>
                  <div className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center justify-between">
                      <span>Language</span>
                      <span className="font-medium">{course.language}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Level</span>
                      <span className="font-medium">{course.difficulty_level || course.difficulty || 'Beginner'}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Duration</span>
                      <span className="font-medium">{formatDuration(course.duration || 0)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Students</span>
                      <span className="font-medium">{(course.student_count || course.enrollment_count || 0).toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Rating</span>
                      <span className="font-medium">{(course.rating || 0).toFixed(1)} ⭐</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'curriculum' && (
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Course Curriculum</h3>
              <div className="space-y-4">
                {course.modules?.map((module, moduleIndex) => (
                  <div key={module._id} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                    <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-white">
                            Module {moduleIndex + 1}: {module.title}
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            {module.description}
                          </p>
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {formatDuration(module.duration)}
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <ul className="space-y-2">
                        {module.lessons?.map((lesson, lessonIndex) => (
                          <li key={lesson._id} className="flex items-center justify-between py-2">
                            <div className="flex items-center">
                              <Play className="w-4 h-4 text-gray-400 mr-3" />
                              <span className="text-sm text-gray-600 dark:text-gray-400">
                                {lessonIndex + 1}. {lesson.title}
                              </span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-xs text-gray-500 dark:text-gray-400">
                                {formatDuration(lesson.duration)}
                              </span>
                              {lesson.isCompleted && (
                                <CheckCircle className="w-4 h-4 text-green-500" />
                              )}
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Student Reviews</h3>
              <p className="text-gray-600 dark:text-gray-400">Reviews feature coming soon...</p>
            </div>
          )}

          {activeTab === 'instructor' && (
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">About the Instructor</h3>
              {course.instructor ? (
                <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                  <div className="flex items-start space-x-4">
                    {course.instructor.avatar ? (
                      <img
                        src={course.instructor.avatar}
                        alt={course.instructor.name || 'Instructor'}
                        className="w-16 h-16 rounded-full"
                      />
                    ) : (
                      <div className="w-16 h-16 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <span className="text-xl text-gray-600 dark:text-gray-400 font-medium">
                          {(course.instructor.name || 'I').charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {course.instructor.name || 'Unknown Instructor'}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-400 mt-1">
                        {course.instructor.bio || 'Experienced instructor with a passion for teaching.'}
                      </p>
                      <div className="flex items-center space-x-6 mt-3 text-sm text-gray-500 dark:text-gray-400">
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-400 mr-1" />
                          <span>{course.instructor.rating?.toFixed(1) || 'N/A'}</span>
                        </div>
                        <div className="flex items-center">
                          <Users className="w-4 h-4 mr-1" />
                          <span>{course.instructor.student_count?.toLocaleString() || '0'} students</span>
                        </div>
                        <div className="flex items-center">
                          <BookOpen className="w-4 h-4 mr-1" />
                          <span>{course.instructor.course_count || '0'} courses</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                  <p className="text-gray-600 dark:text-gray-400">No instructor information available.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';
import { useAuthStore } from '@/stores/authStore';
import { 
  Play, 
  BookOpen, 
  FileText, 
  HelpCircle, 
  Clock, 
  CheckCircle, 
  Lock,
  ChevronRight,
  ChevronDown,
  Video,
  FileText as ReadingIcon,
  HelpCircle as QuizIcon,
  Award,
  Users,
  Star,
  Calendar,
  Download
} from 'lucide-react';

interface CourseContent {
  _id: string;
  title: string;
  description: string;
  modules: CourseModule[];
  is_enrolled?: boolean;
}

interface CourseModule {
  _id: string;
  title: string;
  description: string;
  order_index: number;
  lessons: CourseLesson[];
  quizzes: CourseQuiz[];
}

interface CourseLesson {
  _id: string;
  title: string;
  description: string;
  lesson_type: 'video' | 'reading' | 'quiz' | 'assignment' | 'live_session';
  content?: string;
  video_url?: string;
  video_duration?: number;
  quiz_id?: string;
  order_index: number;
  is_preview: boolean;
}

interface CourseQuiz {
  _id: string;
  title: string;
  description: string;
  time_limit?: number;
  passing_score: number;
  max_attempts: number;
  questions: QuizQuestion[];
}

interface QuizQuestion {
  _id: string;
  question: string;
  question_type: 'multiple_choice' | 'true_false' | 'fill_blank' | 'essay';
  options?: string[];
  correct_answer: string[];
  explanation?: string;
  points: number;
}

interface LessonProgress {
  _id: string;
  lesson_id: string;
  is_completed: boolean;
  progress_percentage: number;
  completed_at?: string;
}

const CourseContentPage: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuthStore();
  const queryClient = useQueryClient();
  
  // Debug logging
  console.log('CourseContentPage rendered - courseId:', courseId);
  
  const [expandedModules, setExpandedModules] = useState<Set<string>>(new Set());
  const [selectedLesson, setSelectedLesson] = useState<CourseLesson | null>(null);
  const [selectedQuiz, setSelectedQuiz] = useState<CourseQuiz | null>(null);

  // Fetch course content
  const { data: courseContent, isLoading: courseLoading, error: courseError } = useQuery({
    queryKey: ['courseContent', courseId],
    queryFn: () => apiClient.getCourseContent(courseId!),
    enabled: !!courseId,
  });

  // Fetch user progress
  const { data: userProgress, isLoading: progressLoading } = useQuery({
    queryKey: ['userProgress', courseId],
    queryFn: () => apiClient.getUserProgress(courseId!),
    enabled: !!courseId && isAuthenticated,
  });

  // Update lesson progress mutation
  const updateProgressMutation = useMutation({
    mutationFn: ({ lessonId, progressData }: { lessonId: string; progressData: any }) =>
      apiClient.updateLessonProgress(courseId!, lessonId, progressData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userProgress', courseId] });
    },
  });

  const toggleModule = (moduleId: string) => {
    const newExpanded = new Set(expandedModules);
    if (newExpanded.has(moduleId)) {
      newExpanded.delete(moduleId);
    } else {
      newExpanded.add(moduleId);
    }
    setExpandedModules(newExpanded);
  };

  const getLessonIcon = (lessonType: string) => {
    switch (lessonType) {
      case 'video':
        return <Video className="w-4 h-4" />;
      case 'reading':
        return <ReadingIcon className="w-4 h-4" />;
      case 'quiz':
        return <QuizIcon className="w-4 h-4" />;
      default:
        return <BookOpen className="w-4 h-4" />;
    }
  };

  const getLessonProgress = (lessonId: string) => {
    if (!userProgress?.data) return null;
    return userProgress.data.find((p: LessonProgress) => p.lesson_id === lessonId);
  };

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleLessonClick = (lesson: CourseLesson) => {
    if (!isAuthenticated && !lesson.is_preview) {
      navigate('/login');
      return;
    }
    
    if (!isEnrolled && !lesson.is_preview) {
      alert('You need to enroll in this course to access this lesson.');
      return;
    }
    
    if (lesson.lesson_type === 'quiz' && lesson.quiz_id) {
      setSelectedQuiz(null); // Will be loaded when quiz is fetched
      setSelectedLesson(lesson);
    } else {
      setSelectedLesson(lesson);
      setSelectedQuiz(null);
    }
  };

  const markLessonComplete = (lessonId: string) => {
    updateProgressMutation.mutate({
      lessonId,
      progressData: {
        is_completed: true,
        progress_percentage: 100,
      },
    });
  };

  if (courseLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (courseError || !courseContent?.data) {
    console.log('CourseContentPage Error Debug:');
    console.log('courseError:', courseError);
    console.log('courseContent:', courseContent);
    console.log('courseContent?.data:', courseContent?.data);
    
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Course Not Found</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">The course you're looking for doesn't exist.</p>
          <p className="text-sm text-gray-500 mb-4">Debug: courseId = {courseId}</p>
          <button
            onClick={() => navigate('/courses')}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Browse Courses
          </button>
        </div>
      </div>
    );
  }

  const course = courseContent.data;
  const isEnrolled = (courseContent as any)?.is_enrolled ?? false;

  console.log('CourseContentPage Success Debug:');
  console.log('course:', course);
  console.log('isEnrolled:', isEnrolled);
  console.log('course.modules:', course?.modules);
  console.log('course.modules?.length:', course?.modules?.length);

  // Check if course has modules
  if (!course?.modules || course.modules.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-8 text-center">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {course?.title || 'Course Content'}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              This course doesn't have any content modules yet. The instructor is still working on adding lessons and materials.
            </p>
            <div className="space-y-4">
              <button
                onClick={() => navigate('/courses')}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors mr-4"
              >
                Browse Other Courses
              </button>
              <button
                onClick={() => navigate(-1)}
                className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors"
              >
                Go Back
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Course Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {course.title}
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {course.description}
              </p>
              <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  {course.duration} hours
                </div>
                <div className="flex items-center">
                  <Users className="w-4 h-4 mr-1" />
                  {course.enrollment_count} students
                </div>
                <div className="flex items-center">
                  <Star className="w-4 h-4 mr-1" />
                  {course.rating?.toFixed(1) || '0.0'} rating
                </div>
                <div className="flex items-center">
                  <Award className="w-4 h-4 mr-1" />
                  Certificate available
                </div>
              </div>
            </div>
            <div className="ml-6">
              <button
                onClick={() => navigate('/courses')}
                className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                Back to Courses
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Course Content Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Course Content</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {course.modules?.length || 0} modules • {course.modules?.reduce((total, module) => total + (module.lessons?.length || 0), 0) || 0} lessons
                </p>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  {course.modules?.map((module) => (
                    <div key={module._id} className="border border-gray-200 dark:border-gray-700 rounded-lg">
                      <button
                        onClick={() => toggleModule(module._id)}
                        className="w-full p-4 text-left flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                      >
                        <div>
                          <h3 className="font-medium text-gray-900 dark:text-white">
                            Module {module.order_index}: {module.title}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            {module.lessons?.length || 0} lessons
                          </p>
                        </div>
                        {expandedModules.has(module._id) ? (
                          <ChevronDown className="w-5 h-5 text-gray-400" />
                        ) : (
                          <ChevronRight className="w-5 h-5 text-gray-400" />
                        )}
                      </button>
                      
                      {expandedModules.has(module._id) && (
                        <div className="border-t border-gray-200 dark:border-gray-700">
                          <div className="p-4 space-y-2">
                            {module.lessons?.map((lesson) => {
                              const progress = getLessonProgress(lesson._id);
                              const isCompleted = progress?.is_completed || false;
                              const isLocked = (!isAuthenticated && !lesson.is_preview) || (!isEnrolled && !lesson.is_preview);
                              
                              return (
                                <button
                                  key={lesson._id}
                                  onClick={() => handleLessonClick(lesson)}
                                  className={`w-full p-3 text-left rounded-lg flex items-center space-x-3 transition-colors ${
                                    isLocked
                                      ? 'bg-gray-100 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                                      : 'hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white'
                                  }`}
                                  disabled={isLocked}
                                >
                                  <div className="flex-shrink-0">
                                    {isLocked ? (
                                      <Lock className="w-4 h-4" />
                                    ) : (
                                      getLessonIcon(lesson.lesson_type)
                                    )}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between">
                                      <p className="text-sm font-medium truncate">
                                        {lesson.title}
                                      </p>
                                      {isCompleted && (
                                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                                      )}
                                    </div>
                                    <div className="flex items-center justify-between mt-1">
                                      <p className="text-xs text-gray-500 dark:text-gray-400">
                                        {lesson.lesson_type === 'video' && lesson.video_duration && (
                                          <span>{formatDuration(lesson.video_duration)}</span>
                                        )}
                                        {lesson.lesson_type === 'reading' && (
                                          <span>Reading</span>
                                        )}
                                        {lesson.lesson_type === 'quiz' && (
                                          <span>Quiz</span>
                                        )}
                                        {lesson.is_preview && (
                                          <span className="text-blue-500">Preview</span>
                                        )}
                                      </p>
                                      {progress && !isCompleted && (
                                        <div className="w-16 bg-gray-200 dark:bg-gray-600 rounded-full h-1">
                                          <div
                                            className="bg-blue-600 h-1 rounded-full"
                                            style={{ width: `${progress.progress_percentage}%` }}
                                          ></div>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-2">
            {selectedLesson ? (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {selectedLesson.title}
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 mt-1">
                        {selectedLesson.description}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getLessonIcon(selectedLesson.lesson_type)}
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {selectedLesson.lesson_type}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  {selectedLesson.lesson_type === 'video' && (
                    <div>
                      <div className="bg-gray-900 rounded-lg aspect-video flex items-center justify-center mb-6">
                        <div className="text-center text-white">
                          <Play className="w-16 h-16 mx-auto mb-4" />
                          <p className="text-lg font-medium">Video Player</p>
                          <p className="text-sm text-gray-300">
                            {selectedLesson.video_duration && formatDuration(selectedLesson.video_duration)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Video URL: {selectedLesson.video_url}
                        </p>
                        <button
                          onClick={() => markLessonComplete(selectedLesson._id)}
                          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                        >
                          Mark Complete
                        </button>
                      </div>
                    </div>
                  )}
                  
                  {selectedLesson.lesson_type === 'reading' && (
                    <div>
                      <div className="prose dark:prose-invert max-w-none">
                        <div dangerouslySetInnerHTML={{ __html: selectedLesson.content || '' }} />
                      </div>
                      <div className="mt-6 flex justify-end">
                        <button
                          onClick={() => markLessonComplete(selectedLesson._id)}
                          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                        >
                          Mark Complete
                        </button>
                      </div>
                    </div>
                  )}
                  
                  {selectedLesson.lesson_type === 'quiz' && (
                    <div>
                      <div className="text-center py-12">
                        <QuizIcon className="w-16 h-16 mx-auto text-blue-600 mb-4" />
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                          Quiz: {selectedLesson.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-6">
                          Test your knowledge with this quiz
                        </p>
                        <button
                          onClick={() => {
                            // Load quiz questions
                            setSelectedQuiz(null); // Will be implemented
                          }}
                          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          Start Quiz
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="p-12 text-center">
                  <BookOpen className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    Welcome to {course.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Select a lesson from the sidebar to start learning
                  </p>
                  {!isAuthenticated && (
                    <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                      <p className="text-blue-800 dark:text-blue-200 text-sm">
                        Sign in to access all course content and track your progress
                      </p>
                    </div>
                  )}
                  {isAuthenticated && !isEnrolled && (
                    <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                      <p className="text-yellow-800 dark:text-yellow-200 text-sm">
                        You're viewing preview content. Enroll in this course to access all lessons and track your progress.
                      </p>
                    </div>
                  )}
                  {isAuthenticated && isEnrolled && (
                    <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                      <p className="text-green-800 dark:text-green-200 text-sm">
                        You're enrolled in this course! Access all lessons and track your progress.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseContentPage;

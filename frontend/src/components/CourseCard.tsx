import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Star, 
  Users, 
  Clock, 
  DollarSign, 
  BookOpen, 
  Play,
  TrendingUp,
  Award,
  Globe,
  Heart
} from 'lucide-react';

interface Course {
  _id?: string;
  id?: string;
  title: string;
  description: string;
  long_description?: string;
  longDescription?: string;
  category: string;
  difficulty?: string;
  level?: string;
  price: number;
  instructor?: {
    name: string;
    avatar?: string;
  };
  thumbnail?: string;
  rating?: number;
  studentCount?: number;
  student_count?: number;
  duration?: number;
  language?: string;
  createdAt?: string;
  created_at?: string;
}

interface CourseCardProps {
  course: Course;
  viewMode?: 'grid' | 'list';
}

const CourseCard: React.FC<CourseCardProps> = ({ course, viewMode = 'grid' }) => {
  // Debug: Log the course data
  console.log('CourseCard received course:', course);
  console.log('Course ID:', course._id || course.id);
  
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

  const getDifficultyColor = (difficulty: string | undefined) => {
    if (!difficulty || typeof difficulty !== 'string') {
      return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
    
    switch (difficulty.toLowerCase()) {
      case 'beginner':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300';
      case 'advanced':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  const getCategoryIcon = (category: string) => {
    const categoryIcons: { [key: string]: string } = {
      'Web Development': '💻',
      'Data Science': '📊',
      'Digital Marketing': '📈',
      'Graphic Design': '🎨',
      'Business Analytics': '📋',
      'Mobile Development': '📱',
      'Programming': '💻',
      'Design': '🎨',
      'Business': '📊',
      'Marketing': '📈',
      'Music': '🎵',
      'Photography': '📷'
    };
    return categoryIcons[category] || '📚';
  };

  if (viewMode === 'list') {
    return (
      <Link to={`/courses/${course._id || course.id}`} className="group">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600">
          <div className="flex">
            {/* Course Thumbnail */}
            <div className="relative w-64 h-48 bg-gray-200 dark:bg-gray-700 overflow-hidden flex-shrink-0">
              {course.thumbnail ? (
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-blue-600">
                  <BookOpen className="h-16 w-16 text-white" />
                </div>
              )}
              
              {/* Play Button Overlay */}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
                  <Play className="w-6 h-6 text-blue-600 ml-1" />
                </div>
              </div>

              {/* Price Badge */}
              <div className="absolute top-3 right-3">
                <span className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                  {formatPrice(course.price)}
                </span>
              </div>

              {/* Difficulty Badge */}
              <div className="absolute top-3 left-3">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(course.level || course.difficulty || 'beginner')}`}>
                  {course.level || course.difficulty || 'Beginner'}
                </span>
              </div>
            </div>

            {/* Course Content */}
            <div className="flex-1 p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  {/* Category */}
                  <div className="flex items-center text-sm text-blue-600 dark:text-blue-400 font-semibold mb-3">
                    <span className="mr-2">{getCategoryIcon(course.category)}</span>
                    {course.category}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                    {course.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2 leading-relaxed">
                    {course.description}
                  </p>

                  {/* Instructor */}
                  <div className="flex items-center mb-4">
                    {course.instructor?.avatar ? (
                      <img
                        src={course.instructor.avatar}
                        alt={course.instructor.name}
                        className="w-8 h-8 rounded-full mr-3"
                      />
                    ) : (
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full mr-3 flex items-center justify-center">
                        <span className="text-sm text-white font-semibold">
                          {(course.instructor?.name || 'I').charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                    <div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {course.instructor?.name || 'Instructor'}
                      </span>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        Instructor
                      </div>
                    </div>
                  </div>
                </div>

                {/* Course Stats */}
                <div className="flex flex-col items-end space-y-3 ml-6">
                  <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 mr-1" />
                      <span className="font-medium">{(course.rating || 0).toFixed(1)}</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      <span className="font-medium">{(course.studentCount || course.student_count || 0).toLocaleString()}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      <span className="font-medium">{formatDuration(course.duration || 0)}</span>
                    </div>
                  </div>

                  {/* Language */}
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                    <Globe className="w-4 h-4 mr-1" />
                    <span>{course.language}</span>
                  </div>

                  {/* Favorite Button */}
                  <button className="p-2 text-gray-400 hover:text-red-500 transition-colors duration-200">
                    <Heart className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  // Grid View (Default)
  return (
    <Link to={`/courses/${course._id || course.id}`} className="group">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 transform hover:-translate-y-2">
        {/* Course Thumbnail */}
        <div className="relative h-48 bg-gray-200 dark:bg-gray-700 overflow-hidden">
          {course.thumbnail ? (
            <img
              src={course.thumbnail}
              alt={course.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-blue-600">
              <BookOpen className="h-16 w-16 text-white" />
            </div>
          )}
          
          {/* Play Button Overlay */}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
              <Play className="w-6 h-6 text-blue-600 ml-1" />
            </div>
          </div>

          {/* Price Badge */}
          <div className="absolute top-3 right-3">
            <span className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
              {formatPrice(course.price)}
            </span>
          </div>

          {/* Difficulty Badge */}
          <div className="absolute top-3 left-3">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(course.level || course.difficulty || 'beginner')}`}>
              {course.level || course.difficulty || 'Beginner'}
            </span>
          </div>

          {/* Favorite Button */}
          <div className="absolute top-3 left-12">
            <button className="p-2 bg-white/90 dark:bg-gray-800/90 rounded-full text-gray-400 hover:text-red-500 transition-colors duration-200 backdrop-blur-sm">
              <Heart className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Course Content */}
        <div className="p-6">
          {/* Category */}
          <div className="flex items-center text-sm text-blue-600 dark:text-blue-400 font-semibold mb-3">
            <span className="mr-2">{getCategoryIcon(course.category)}</span>
            {course.category}
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {course.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2 leading-relaxed">
            {course.description}
          </p>

          {/* Instructor */}
          <div className="flex items-center mb-4">
            {course.instructor?.avatar ? (
              <img
                src={course.instructor.avatar}
                alt={course.instructor.name}
                className="w-8 h-8 rounded-full mr-3"
              />
            ) : (
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full mr-3 flex items-center justify-center">
                <span className="text-sm text-white font-semibold">
                  {(course.instructor?.name || 'I').charAt(0).toUpperCase()}
                </span>
              </div>
            )}
            <div>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {course.instructor?.name || 'Instructor'}
              </span>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                Instructor
              </div>
            </div>
          </div>

          {/* Course Stats */}
          <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-3">
            <div className="flex items-center">
              <Star className="w-4 h-4 text-yellow-400 mr-1" />
              <span className="font-medium">{(course.rating || 0).toFixed(1)}</span>
            </div>
            <div className="flex items-center">
              <Users className="w-4 h-4 mr-1" />
              <span className="font-medium">{(course.studentCount || 0).toLocaleString()}</span>
            </div>
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              <span className="font-medium">{formatDuration(course.duration || 0)}</span>
            </div>
          </div>

          {/* Language */}
          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
            <Globe className="w-4 h-4 mr-1" />
            <span>{course.language}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CourseCard;

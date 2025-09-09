import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { 
  BookOpen, 
  Target, 
  TrendingUp, 
  Award, 
  Clock, 
  Users,
  ArrowRight,
  CheckCircle,
  Play,
  Star,
  Calendar,
  MapPin,
  DollarSign,
  Shield,
  Download,
  Share2,
  Heart,
  ChevronDown,
  ChevronUp,
  Bookmark,
  MessageCircle,
  BarChart3
} from 'lucide-react';

const LearningPathDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuthStore();
  const [activeTab, setActiveTab] = useState('overview');
  const [expandedModules, setExpandedModules] = useState<number[]>([]);

  // Mock data for the learning path
  const learningPath = {
    id: id || '1',
    title: 'Web Development Mastery',
    description: 'From HTML basics to full-stack development with modern frameworks',
    longDescription: 'This comprehensive learning path takes you from complete beginner to professional web developer. You\'ll learn HTML, CSS, JavaScript, React, Node.js, and database management. By the end, you\'ll be able to build complete web applications and deploy them to production.',
    duration: '6 months',
    courses: 24,
    students: 15420,
    rating: 4.8,
    level: 'Beginner to Advanced',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Database', 'Git', 'Deployment'],
    price: 299,
    originalPrice: 599,
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop',
    isPopular: true,
    instructor: {
      name: 'Dr. Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      bio: 'Senior Software Engineer with 10+ years of experience in web development and machine learning.',
      rating: 4.9,
      students: 25000,
      courses: 15
    },
    curriculum: [
      {
        id: 1,
        title: 'Foundation Phase',
        description: 'Build a solid foundation in web development basics',
        duration: '6 weeks',
        courses: 6,
        modules: [
          {
            id: 1,
            title: 'HTML Fundamentals',
            description: 'Learn the structure and semantics of HTML',
            duration: '2 hours',
            lessons: 8,
            type: 'video',
            isCompleted: false
          },
          {
            id: 2,
            title: 'CSS Styling',
            description: 'Master CSS for beautiful and responsive designs',
            duration: '3 hours',
            lessons: 12,
            type: 'video',
            isCompleted: false
          },
          {
            id: 3,
            title: 'JavaScript Basics',
            description: 'Learn programming fundamentals with JavaScript',
            duration: '4 hours',
            lessons: 15,
            type: 'video',
            isCompleted: false
          }
        ]
      },
      {
        id: 2,
        title: 'Frontend Development',
        description: 'Build interactive user interfaces with modern frameworks',
        duration: '8 weeks',
        courses: 8,
        modules: [
          {
            id: 4,
            title: 'React Fundamentals',
            description: 'Learn React.js for building user interfaces',
            duration: '5 hours',
            lessons: 20,
            type: 'video',
            isCompleted: false
          },
          {
            id: 5,
            title: 'State Management',
            description: 'Master state management with Redux and Context API',
            duration: '4 hours',
            lessons: 16,
            type: 'video',
            isCompleted: false
          }
        ]
      },
      {
        id: 3,
        title: 'Backend Development',
        description: 'Create server-side applications and APIs',
        duration: '6 weeks',
        courses: 6,
        modules: [
          {
            id: 6,
            title: 'Node.js & Express',
            description: 'Build server-side applications with Node.js',
            duration: '6 hours',
            lessons: 24,
            type: 'video',
            isCompleted: false
          },
          {
            id: 7,
            title: 'Database Design',
            description: 'Learn database design and management',
            duration: '4 hours',
            lessons: 18,
            type: 'video',
            isCompleted: false
          }
        ]
      },
      {
        id: 4,
        title: 'Advanced Topics',
        description: 'Master advanced web development concepts',
        duration: '4 weeks',
        courses: 4,
        modules: [
          {
            id: 8,
            title: 'Testing & Deployment',
            description: 'Learn testing strategies and deployment',
            duration: '3 hours',
            lessons: 12,
            type: 'video',
            isCompleted: false
          },
          {
            id: 9,
            title: 'Performance Optimization',
            description: 'Optimize your applications for speed',
            duration: '2 hours',
            lessons: 10,
            type: 'video',
            isCompleted: false
          }
        ]
      }
    ],
    outcomes: [
      'Build responsive websites with HTML, CSS, and JavaScript',
      'Create dynamic web applications with React',
      'Develop backend APIs with Node.js and Express',
      'Design and manage databases',
      'Deploy applications to the cloud',
      'Implement testing and debugging strategies',
      'Optimize applications for performance',
      'Work with version control systems like Git'
    ],
    requirements: [
      'Basic computer skills',
      'No programming experience required',
      'A computer with internet connection',
      'Dedication to learn and practice'
    ],
    reviews: [
      {
        id: 1,
        user: 'Alex Chen',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face',
        rating: 5,
        date: '2 weeks ago',
        comment: 'This learning path completely transformed my career. The structured approach made learning web development so much easier. Highly recommended!'
      },
      {
        id: 2,
        user: 'Maria Garcia',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face',
        rating: 5,
        date: '1 month ago',
        comment: 'Excellent content and great instructor. The projects are practical and helped me build a strong portfolio.'
      },
      {
        id: 3,
        user: 'David Kim',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face',
        rating: 4,
        date: '3 weeks ago',
        comment: 'Very comprehensive course. The only minor issue is that some advanced topics could use more detailed explanations.'
      }
    ]
  };

  const toggleModule = (moduleId: number) => {
    setExpandedModules(prev => 
      prev.includes(moduleId) 
        ? prev.filter(id => id !== moduleId)
        : [...prev, moduleId]
    );
  };

  const enrollInPath = () => {
    console.log('🎯 Learning Path Enrollment clicked - isAuthenticated:', isAuthenticated, 'user:', user);
    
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
      alert('Only students can enroll in learning paths. Your current role is: ' + user.role);
      return;
    }
    
    console.log('✅ User authenticated, proceeding with learning path enrollment');
    
    // Show loading state
    const button = document.querySelector('[data-enroll-button]') as HTMLButtonElement;
    if (button) {
      button.disabled = true;
      button.innerHTML = '<div class="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>Enrolling...';
    }
    
    // Simulate API call delay
    setTimeout(() => {
      // Simulate enrollment success
      alert(`Successfully enrolled in "${learningPath.title}" learning path! You can now access all courses in this path.`);
      
      // Navigate to enrollments page
      navigate('/enrollments');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            {/* Left Content */}
            <div className="flex-1">
              <nav className="flex items-center space-x-2 text-blue-100 mb-6">
                <Link to="/learning-paths" className="hover:text-white transition-colors">
                  Learning Paths
                </Link>
                <ArrowRight className="w-4 h-4" />
                <span className="text-white">{learningPath.title}</span>
              </nav>
              
              <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
                {learningPath.title}
              </h1>
              <p className="text-xl text-blue-100 mb-6 max-w-3xl">
                {learningPath.description}
              </p>
              
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center text-white/90">
                  <Clock className="w-5 h-5 mr-2" />
                  <span>{learningPath.duration}</span>
                </div>
                <div className="flex items-center text-white/90">
                  <BookOpen className="w-5 h-5 mr-2" />
                  <span>{learningPath.courses} courses</span>
                </div>
                <div className="flex items-center text-white/90">
                  <Users className="w-5 h-5 mr-2" />
                  <span>{learningPath.students.toLocaleString()} students</span>
                </div>
                <div className="flex items-center text-white/90">
                  <Star className="w-5 h-5 mr-2 text-yellow-400" />
                  <span>{learningPath.rating}</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {learningPath.skills.map((skill, index) => (
                  <span 
                    key={index}
                    className="px-3 py-1 bg-white/20 text-white rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            {/* Right Content - Enrollment Card */}
            <div className="w-full lg:w-96">
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
                <div className="text-center mb-6">
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <span className="text-3xl font-bold text-gray-900 dark:text-white">
                      ${learningPath.price}
                    </span>
                    <span className="text-lg text-gray-500 line-through">
                      ${learningPath.originalPrice}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    One-time payment • Lifetime access
                  </p>
                </div>
                
                <button
                  onClick={enrollInPath}
                  data-enroll-button
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-xl font-semibold transition-colors duration-200 mb-4 flex items-center justify-center"
                >
                  <BookOpen className="w-5 h-5 mr-2" />
                  Enroll Now
                </button>
                
                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-600 dark:text-gray-400">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                    <span>Full lifetime access</span>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-400">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                    <span>Certificate of completion</span>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-400">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                    <span>Downloadable resources</span>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-400">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                    <span>Community support</span>
                  </div>
                </div>
                
                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">30-Day Money-Back Guarantee</span>
                    <Shield className="w-4 h-4 text-green-500" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Tabs */}
        <div className="flex flex-wrap border-b border-gray-200 dark:border-gray-700 mb-8">
          {[
            { id: 'overview', label: 'Overview', icon: BookOpen },
            { id: 'curriculum', label: 'Curriculum', icon: Target },
            { id: 'instructor', label: 'Instructor', icon: Users },
            { id: 'reviews', label: 'Reviews', icon: Star }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
              }`}
            >
              <tab.icon className="w-4 h-4 mr-2" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                About This Learning Path
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                {learningPath.longDescription}
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                What you'll learn
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                {learningPath.outcomes.map((outcome, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 dark:text-gray-400">{outcome}</span>
                  </div>
                ))}
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Requirements
              </h3>
              <div className="space-y-2 mb-8">
                {learningPath.requirements.map((requirement, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-gray-400 rounded-full mr-3 mt-2 flex-shrink-0" />
                    <span className="text-gray-600 dark:text-gray-400">{requirement}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Learning Path Stats
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Duration</span>
                    <span className="font-medium text-gray-900 dark:text-white">{learningPath.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Courses</span>
                    <span className="font-medium text-gray-900 dark:text-white">{learningPath.courses}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Level</span>
                    <span className="font-medium text-gray-900 dark:text-white">{learningPath.level}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Students</span>
                    <span className="font-medium text-gray-900 dark:text-white">{learningPath.students.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Rating</span>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 mr-1" />
                      <span className="font-medium text-gray-900 dark:text-white">{learningPath.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Share This Path
                </h3>
                <div className="flex space-x-3">
                  <button 
                    onClick={() => {
                      // Share functionality
                      if (navigator.share) {
                        navigator.share({
                          title: learningPath.title,
                          text: learningPath.description,
                          url: window.location.href,
                        });
                      } else {
                        // Fallback: copy to clipboard
                        navigator.clipboard.writeText(window.location.href);
                        alert('Learning path link copied to clipboard!');
                      }
                    }}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors"
                  >
                    <Share2 className="w-4 h-4 mr-2 inline" />
                    Share
                  </button>
                  <button 
                    onClick={() => {
                      // Save to favorites functionality
                      if (!isAuthenticated) {
                        navigate('/login');
                        return;
                      }
                      alert('Learning path saved to favorites!');
                    }}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 py-2 px-4 rounded-lg text-sm font-medium transition-colors"
                  >
                    <Heart className="w-4 h-4 mr-2 inline" />
                    Save
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'curriculum' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Curriculum
            </h2>
            <div className="space-y-6">
              {learningPath.curriculum.map((phase) => (
                <div key={phase.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
                  <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                          {phase.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-2">
                          {phase.description}
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                          <span className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {phase.duration}
                          </span>
                          <span className="flex items-center">
                            <BookOpen className="w-4 h-4 mr-1" />
                            {phase.courses} courses
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="space-y-3">
                      {phase.modules.map((module) => (
                        <div key={module.id} className="border border-gray-200 dark:border-gray-700 rounded-lg">
                          <div 
                            className="p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                            onClick={() => toggleModule(module.id)}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center">
                                <Play className="w-5 h-5 text-gray-400 mr-3" />
                                <div>
                                  <h4 className="font-medium text-gray-900 dark:text-white">
                                    {module.title}
                                  </h4>
                                  <p className="text-sm text-gray-600 dark:text-gray-400">
                                    {module.description}
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3">
                                <div className="text-sm text-gray-500 dark:text-gray-400">
                                  {module.duration} • {module.lessons} lessons
                                </div>
                                {expandedModules.includes(module.id) ? (
                                  <ChevronUp className="w-5 h-5 text-gray-400" />
                                ) : (
                                  <ChevronDown className="w-5 h-5 text-gray-400" />
                                )}
                              </div>
                            </div>
                          </div>
                          
                          {expandedModules.includes(module.id) && (
                            <div className="px-4 pb-4">
                              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                                <div className="text-sm text-gray-600 dark:text-gray-400">
                                  <p className="mb-2">This module includes:</p>
                                  <ul className="space-y-1">
                                    <li>• Video lectures with practical examples</li>
                                    <li>• Hands-on coding exercises</li>
                                    <li>• Real-world project implementation</li>
                                    <li>• Quizzes and assessments</li>
                                    <li>• Downloadable resources and code</li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'instructor' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Meet Your Instructor
              </h2>
              
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-6">
                <div className="flex items-start space-x-4">
                  <img 
                    src={learningPath.instructor.avatar} 
                    alt={learningPath.instructor.name}
                    className="w-20 h-20 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {learningPath.instructor.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {learningPath.instructor.bio}
                    </p>
                    <div className="flex items-center space-x-6 text-sm">
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-400 mr-1" />
                        <span className="text-gray-900 dark:text-white font-medium">
                          {learningPath.instructor.rating}
                        </span>
                        <span className="text-gray-500 dark:text-gray-400 ml-1">instructor rating</span>
                      </div>
                      <div className="flex items-center">
                        <Users className="w-4 h-4 text-gray-400 mr-1" />
                        <span className="text-gray-900 dark:text-white font-medium">
                          {learningPath.instructor.students.toLocaleString()}
                        </span>
                        <span className="text-gray-500 dark:text-gray-400 ml-1">students</span>
                      </div>
                      <div className="flex items-center">
                        <BookOpen className="w-4 h-4 text-gray-400 mr-1" />
                        <span className="text-gray-900 dark:text-white font-medium">
                          {learningPath.instructor.courses}
                        </span>
                        <span className="text-gray-500 dark:text-gray-400 ml-1">courses</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Instructor's Teaching Philosophy
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                I believe in learning by doing. My courses are designed to be practical and hands-on, 
                with real-world projects that you can add to your portfolio. I focus on teaching you 
                not just how to code, but how to think like a developer and solve problems effectively.
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Instructor Stats
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Total Students</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {learningPath.instructor.students.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Courses Created</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {learningPath.instructor.courses}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Average Rating</span>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 mr-1" />
                      <span className="font-medium text-gray-900 dark:text-white">
                        {learningPath.instructor.rating}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Student Reviews
              </h2>
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-yellow-400" />
                <span className="text-lg font-semibold text-gray-900 dark:text-white">
                  {learningPath.rating}
                </span>
                <span className="text-gray-500 dark:text-gray-400">
                  ({learningPath.reviews.length} reviews)
                </span>
              </div>
            </div>
            
            <div className="space-y-6">
              {learningPath.reviews.map((review) => (
                <div key={review.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                  <div className="flex items-start space-x-4">
                    <img 
                      src={review.avatar} 
                      alt={review.user}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-gray-900 dark:text-white">
                          {review.user}
                        </h4>
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating ? 'text-yellow-400' : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                        {review.date}
                      </p>
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                        {review.comment}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LearningPathDetail;


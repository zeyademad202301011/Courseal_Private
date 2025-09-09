import { Link, useNavigate } from 'react-router-dom';
import { 
  BookOpen, 
  Search, 
  Users, 
  TrendingUp, 
  ArrowRight, 
  Play, 
  Star, 
  Clock, 
  GraduationCap,
  Award,
  Globe,
  Zap,
  CheckCircle,
  Video,
  Headphones,
  Download
} from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';

const Home = () => {
  const { isAuthenticated, user, logout } = useAuthStore();
  const navigate = useNavigate();
  
  const features = [
    {
      icon: GraduationCap,
      title: 'Expert-Led Courses',
      description: 'Learn from industry professionals and certified instructors with real-world experience.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Globe,
      title: 'Global Community',
      description: 'Connect with learners from 150+ countries and build your professional network.',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Award,
      title: 'Certified Learning',
      description: 'Earn certificates and credentials that are recognized by top companies worldwide.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Zap,
      title: 'Flexible Learning',
      description: 'Learn at your own pace with 24/7 access to courses on any device, anywhere.',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const popularCategories = [
    { name: 'Web Development', icon: '💻', count: '2,500+ courses', color: 'bg-blue-100 text-blue-800' },
    { name: 'Data Science', icon: '📊', count: '1,800+ courses', color: 'bg-green-100 text-green-800' },
    { name: 'Digital Marketing', icon: '📈', count: '3,200+ courses', color: 'bg-purple-100 text-purple-800' },
    { name: 'Graphic Design', icon: '🎨', count: '1,500+ courses', color: 'bg-pink-100 text-pink-800' },
    { name: 'Business Analytics', icon: '📋', count: '900+ courses', color: 'bg-indigo-100 text-indigo-800' },
    { name: 'Mobile Development', icon: '📱', count: '1,200+ courses', color: 'bg-yellow-100 text-yellow-800' },
  ];

  const stats = [
    { number: '500K+', label: 'Active Learners', icon: Users },
    { number: '5K+', label: 'Expert Instructors', icon: GraduationCap },
    { number: '50K+', label: 'Courses Available', icon: BookOpen },
    { number: '98%', label: 'Success Rate', icon: Award },
  ];

  const learningFormats = [
    {
      icon: Video,
      title: 'Video Lectures',
      description: 'High-quality video content with interactive elements',
      color: 'bg-blue-500'
    },
    {
      icon: Headphones,
      title: 'Audio Lessons',
      description: 'Learn on the go with downloadable audio content',
      color: 'bg-green-500'
    },
    {
      icon: Download,
      title: 'Downloadable Resources',
      description: 'Access course materials offline anytime',
      color: 'bg-purple-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center">
            <div className="mb-8">
              <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-white/10 text-white/90 backdrop-blur-sm border border-white/20">
                <Star className="w-4 h-4 mr-2" />
                Trusted by 500K+ learners worldwide
              </span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Master New Skills
              <br />
              <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                Transform Your Future
              </span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-blue-100 mb-10 max-w-3xl mx-auto leading-relaxed">
              Join millions of learners worldwide and unlock your potential with expert-led courses, 
              hands-on projects, and a supportive community.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              {isAuthenticated ? (
                <>
                  {user?.role === 'student' ? (
                    <>
                      <Link
                        to="/courses"
                        className="group bg-white text-blue-600 text-lg px-8 py-4 rounded-2xl font-semibold flex items-center justify-center space-x-3 hover:bg-gray-50 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
                      >
                        <Search className="w-6 h-6" />
                        <span>Explore Courses</span>
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                      <Link
                        to="/my-courses"
                        className="group bg-transparent text-white border-2 border-white/30 text-lg px-8 py-4 rounded-2xl font-semibold flex items-center justify-center space-x-3 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                      >
                        <BookOpen className="w-6 h-6" />
                        <span>My Learning</span>
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/create-course"
                        className="group bg-white text-blue-600 text-lg px-8 py-4 rounded-2xl font-semibold flex items-center justify-center space-x-3 hover:bg-gray-50 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
                      >
                        <BookOpen className="w-6 h-6" />
                        <span>Create Course</span>
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                      <Link
                        to="/my-courses"
                        className="group bg-transparent text-white border-2 border-white/30 text-lg px-8 py-4 rounded-2xl font-semibold flex items-center justify-center space-x-3 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                      >
                        <TrendingUp className="w-6 h-6" />
                        <span>Manage Courses</span>
                      </Link>
                    </>
                  )}
                </>
              ) : (
                <>
                  <Link
                    to="/courses"
                    className="group bg-white text-blue-600 text-lg px-8 py-4 rounded-2xl font-semibold flex items-center justify-center space-x-3 hover:bg-gray-50 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
                  >
                    <Search className="w-6 h-6" />
                    <span>Start Learning</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <button
                    onClick={() => {
                      if (isAuthenticated) {
                        // If user is logged in, logout first then redirect to instructor registration
                        logout().then(() => {
                          navigate('/register?role=instructor');
                        });
                      } else {
                        navigate('/register?role=instructor');
                      }
                    }}
                    className="group bg-transparent text-white border-2 border-white/30 text-lg px-8 py-4 rounded-2xl font-semibold flex items-center justify-center space-x-3 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                  >
                    <GraduationCap className="w-6 h-6" />
                    <span>{isAuthenticated ? "Switch to Instructor" : "Become Instructor"}</span>
                  </button>
                </>
              )}
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-8 text-white/80">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-sm">30-Day Money Back</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-sm">Lifetime Access</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-sm">Certificate Included</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 dark:text-gray-400 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Why Choose Courseal?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Join millions of learners worldwide and transform your career with our comprehensive learning platform.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="group bg-white dark:bg-gray-800 rounded-2xl p-8 text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Formats */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Multiple Learning Formats
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Choose the learning style that works best for you
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {learningFormats.map((format, index) => (
              <div key={index} className="group bg-gray-50 dark:bg-gray-700 rounded-2xl p-8 text-center hover:bg-white dark:hover:bg-gray-600 transition-all duration-300 hover:shadow-xl">
                <div className={`w-16 h-16 ${format.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <format.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  {format.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {format.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Popular Categories
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Explore courses in your favorite subjects
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {popularCategories.map((category, index) => (
              <Link
                key={index}
                to={`/courses?category=${category.name}`}
                className="group bg-white dark:bg-gray-800 rounded-2xl p-6 text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {category.count}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Career?
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-3xl mx-auto leading-relaxed">
            Join thousands of learners who are already advancing their careers with Courseal. 
            Start your learning journey today and unlock your potential.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/courses"
              className="group bg-white text-blue-600 text-lg px-8 py-4 rounded-2xl font-semibold flex items-center justify-center space-x-3 hover:bg-gray-50 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
            >
              <Play className="w-6 h-6" />
              <span>Start Learning</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/register"
              className="group bg-transparent text-white border-2 border-white/30 text-lg px-8 py-4 rounded-2xl font-semibold flex items-center justify-center space-x-3 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
            >
              <Users className="w-6 h-6" />
              <span>Join for Free</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;


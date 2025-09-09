import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BookOpen, Target, Clock, Users, ArrowRight, CheckCircle, Play, Star, Shield, Share2, Heart, ChevronDown, ChevronUp } from 'lucide-react';
const LearningPathDetail = () => {
    const { id } = useParams();
    const [activeTab, setActiveTab] = useState('overview');
    const [expandedModules, setExpandedModules] = useState([]);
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
    const toggleModule = (moduleId) => {
        setExpandedModules(prev => prev.includes(moduleId)
            ? prev.filter(id => id !== moduleId)
            : [...prev, moduleId]);
    };
    const enrollInPath = () => {
        // Handle enrollment logic
        console.log('Enrolling in learning path:', learningPath.id);
    };
    return (_jsxs("div", { className: "min-h-screen bg-gray-50 dark:bg-gray-900", children: [_jsxs("section", { className: "relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 overflow-hidden", children: [_jsx("div", { className: "absolute inset-0 opacity-20", children: _jsx("div", { className: "absolute inset-0", style: {
                                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                                backgroundSize: '60px 60px'
                            } }) }), _jsx("div", { className: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12", children: _jsxs("div", { className: "flex flex-col lg:flex-row gap-8 items-start", children: [_jsxs("div", { className: "flex-1", children: [_jsxs("nav", { className: "flex items-center space-x-2 text-blue-100 mb-6", children: [_jsx(Link, { to: "/learning-paths", className: "hover:text-white transition-colors", children: "Learning Paths" }), _jsx(ArrowRight, { className: "w-4 h-4" }), _jsx("span", { className: "text-white", children: learningPath.title })] }), _jsx("h1", { className: "text-4xl lg:text-5xl font-bold text-white mb-4", children: learningPath.title }), _jsx("p", { className: "text-xl text-blue-100 mb-6 max-w-3xl", children: learningPath.description }), _jsxs("div", { className: "flex flex-wrap gap-4 mb-6", children: [_jsxs("div", { className: "flex items-center text-white/90", children: [_jsx(Clock, { className: "w-5 h-5 mr-2" }), _jsx("span", { children: learningPath.duration })] }), _jsxs("div", { className: "flex items-center text-white/90", children: [_jsx(BookOpen, { className: "w-5 h-5 mr-2" }), _jsxs("span", { children: [learningPath.courses, " courses"] })] }), _jsxs("div", { className: "flex items-center text-white/90", children: [_jsx(Users, { className: "w-5 h-5 mr-2" }), _jsxs("span", { children: [learningPath.students.toLocaleString(), " students"] })] }), _jsxs("div", { className: "flex items-center text-white/90", children: [_jsx(Star, { className: "w-5 h-5 mr-2 text-yellow-400" }), _jsx("span", { children: learningPath.rating })] })] }), _jsx("div", { className: "flex flex-wrap gap-2", children: learningPath.skills.map((skill, index) => (_jsx("span", { className: "px-3 py-1 bg-white/20 text-white rounded-full text-sm font-medium", children: skill }, index))) })] }), _jsx("div", { className: "w-full lg:w-96", children: _jsxs("div", { className: "bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6", children: [_jsxs("div", { className: "text-center mb-6", children: [_jsxs("div", { className: "flex items-center justify-center space-x-2 mb-2", children: [_jsxs("span", { className: "text-3xl font-bold text-gray-900 dark:text-white", children: ["$", learningPath.price] }), _jsxs("span", { className: "text-lg text-gray-500 line-through", children: ["$", learningPath.originalPrice] })] }), _jsx("p", { className: "text-sm text-gray-600 dark:text-gray-400", children: "One-time payment \u2022 Lifetime access" })] }), _jsxs("button", { onClick: enrollInPath, className: "w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-xl font-semibold transition-colors duration-200 mb-4 flex items-center justify-center", children: [_jsx(BookOpen, { className: "w-5 h-5 mr-2" }), "Enroll Now"] }), _jsxs("div", { className: "space-y-3 text-sm", children: [_jsxs("div", { className: "flex items-center text-gray-600 dark:text-gray-400", children: [_jsx(CheckCircle, { className: "w-4 h-4 mr-2 text-green-500" }), _jsx("span", { children: "Full lifetime access" })] }), _jsxs("div", { className: "flex items-center text-gray-600 dark:text-gray-400", children: [_jsx(CheckCircle, { className: "w-4 h-4 mr-2 text-green-500" }), _jsx("span", { children: "Certificate of completion" })] }), _jsxs("div", { className: "flex items-center text-gray-600 dark:text-gray-400", children: [_jsx(CheckCircle, { className: "w-4 h-4 mr-2 text-green-500" }), _jsx("span", { children: "Downloadable resources" })] }), _jsxs("div", { className: "flex items-center text-gray-600 dark:text-gray-400", children: [_jsx(CheckCircle, { className: "w-4 h-4 mr-2 text-green-500" }), _jsx("span", { children: "Community support" })] })] }), _jsx("div", { className: "mt-6 pt-6 border-t border-gray-200 dark:border-gray-700", children: _jsxs("div", { className: "flex items-center justify-between text-sm", children: [_jsx("span", { className: "text-gray-600 dark:text-gray-400", children: "30-Day Money-Back Guarantee" }), _jsx(Shield, { className: "w-4 h-4 text-green-500" })] }) })] }) })] }) })] }), _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12", children: [_jsx("div", { className: "flex flex-wrap border-b border-gray-200 dark:border-gray-700 mb-8", children: [
                            { id: 'overview', label: 'Overview', icon: BookOpen },
                            { id: 'curriculum', label: 'Curriculum', icon: Target },
                            { id: 'instructor', label: 'Instructor', icon: Users },
                            { id: 'reviews', label: 'Reviews', icon: Star }
                        ].map((tab) => (_jsxs("button", { onClick: () => setActiveTab(tab.id), className: `flex items-center px-6 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === tab.id
                                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'}`, children: [_jsx(tab.icon, { className: "w-4 h-4 mr-2" }), tab.label] }, tab.id))) }), activeTab === 'overview' && (_jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [_jsxs("div", { className: "lg:col-span-2", children: [_jsx("h2", { className: "text-2xl font-bold text-gray-900 dark:text-white mb-6", children: "About This Learning Path" }), _jsx("p", { className: "text-gray-600 dark:text-gray-400 mb-6 leading-relaxed", children: learningPath.longDescription }), _jsx("h3", { className: "text-xl font-semibold text-gray-900 dark:text-white mb-4", children: "What you'll learn" }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3 mb-8", children: learningPath.outcomes.map((outcome, index) => (_jsxs("div", { className: "flex items-start", children: [_jsx(CheckCircle, { className: "w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" }), _jsx("span", { className: "text-gray-600 dark:text-gray-400", children: outcome })] }, index))) }), _jsx("h3", { className: "text-xl font-semibold text-gray-900 dark:text-white mb-4", children: "Requirements" }), _jsx("div", { className: "space-y-2 mb-8", children: learningPath.requirements.map((requirement, index) => (_jsxs("div", { className: "flex items-start", children: [_jsx("div", { className: "w-2 h-2 bg-gray-400 rounded-full mr-3 mt-2 flex-shrink-0" }), _jsx("span", { className: "text-gray-600 dark:text-gray-400", children: requirement })] }, index))) })] }), _jsxs("div", { className: "space-y-6", children: [_jsxs("div", { className: "bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6", children: [_jsx("h3", { className: "text-lg font-semibold text-gray-900 dark:text-white mb-4", children: "Learning Path Stats" }), _jsxs("div", { className: "space-y-3", children: [_jsxs("div", { className: "flex justify-between", children: [_jsx("span", { className: "text-gray-600 dark:text-gray-400", children: "Duration" }), _jsx("span", { className: "font-medium text-gray-900 dark:text-white", children: learningPath.duration })] }), _jsxs("div", { className: "flex justify-between", children: [_jsx("span", { className: "text-gray-600 dark:text-gray-400", children: "Courses" }), _jsx("span", { className: "font-medium text-gray-900 dark:text-white", children: learningPath.courses })] }), _jsxs("div", { className: "flex justify-between", children: [_jsx("span", { className: "text-gray-600 dark:text-gray-400", children: "Level" }), _jsx("span", { className: "font-medium text-gray-900 dark:text-white", children: learningPath.level })] }), _jsxs("div", { className: "flex justify-between", children: [_jsx("span", { className: "text-gray-600 dark:text-gray-400", children: "Students" }), _jsx("span", { className: "font-medium text-gray-900 dark:text-white", children: learningPath.students.toLocaleString() })] }), _jsxs("div", { className: "flex justify-between", children: [_jsx("span", { className: "text-gray-600 dark:text-gray-400", children: "Rating" }), _jsxs("div", { className: "flex items-center", children: [_jsx(Star, { className: "w-4 h-4 text-yellow-400 mr-1" }), _jsx("span", { className: "font-medium text-gray-900 dark:text-white", children: learningPath.rating })] })] })] })] }), _jsxs("div", { className: "bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6", children: [_jsx("h3", { className: "text-lg font-semibold text-gray-900 dark:text-white mb-4", children: "Share This Path" }), _jsxs("div", { className: "flex space-x-3", children: [_jsxs("button", { className: "flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors", children: [_jsx(Share2, { className: "w-4 h-4 mr-2 inline" }), "Share"] }), _jsxs("button", { className: "flex-1 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 py-2 px-4 rounded-lg text-sm font-medium transition-colors", children: [_jsx(Heart, { className: "w-4 h-4 mr-2 inline" }), "Save"] })] })] })] })] })), activeTab === 'curriculum' && (_jsxs("div", { children: [_jsx("h2", { className: "text-2xl font-bold text-gray-900 dark:text-white mb-6", children: "Curriculum" }), _jsx("div", { className: "space-y-6", children: learningPath.curriculum.map((phase) => (_jsxs("div", { className: "bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden", children: [_jsx("div", { className: "p-6 border-b border-gray-200 dark:border-gray-700", children: _jsx("div", { className: "flex items-center justify-between", children: _jsxs("div", { children: [_jsx("h3", { className: "text-xl font-semibold text-gray-900 dark:text-white mb-2", children: phase.title }), _jsx("p", { className: "text-gray-600 dark:text-gray-400 mb-2", children: phase.description }), _jsxs("div", { className: "flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400", children: [_jsxs("span", { className: "flex items-center", children: [_jsx(Clock, { className: "w-4 h-4 mr-1" }), phase.duration] }), _jsxs("span", { className: "flex items-center", children: [_jsx(BookOpen, { className: "w-4 h-4 mr-1" }), phase.courses, " courses"] })] })] }) }) }), _jsx("div", { className: "p-6", children: _jsx("div", { className: "space-y-3", children: phase.modules.map((module) => (_jsxs("div", { className: "border border-gray-200 dark:border-gray-700 rounded-lg", children: [_jsx("div", { className: "p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors", onClick: () => toggleModule(module.id), children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { className: "flex items-center", children: [_jsx(Play, { className: "w-5 h-5 text-gray-400 mr-3" }), _jsxs("div", { children: [_jsx("h4", { className: "font-medium text-gray-900 dark:text-white", children: module.title }), _jsx("p", { className: "text-sm text-gray-600 dark:text-gray-400", children: module.description })] })] }), _jsxs("div", { className: "flex items-center space-x-3", children: [_jsxs("div", { className: "text-sm text-gray-500 dark:text-gray-400", children: [module.duration, " \u2022 ", module.lessons, " lessons"] }), expandedModules.includes(module.id) ? (_jsx(ChevronUp, { className: "w-5 h-5 text-gray-400" })) : (_jsx(ChevronDown, { className: "w-5 h-5 text-gray-400" }))] })] }) }), expandedModules.includes(module.id) && (_jsx("div", { className: "px-4 pb-4", children: _jsx("div", { className: "bg-gray-50 dark:bg-gray-700 rounded-lg p-4", children: _jsxs("div", { className: "text-sm text-gray-600 dark:text-gray-400", children: [_jsx("p", { className: "mb-2", children: "This module includes:" }), _jsxs("ul", { className: "space-y-1", children: [_jsx("li", { children: "\u2022 Video lectures with practical examples" }), _jsx("li", { children: "\u2022 Hands-on coding exercises" }), _jsx("li", { children: "\u2022 Real-world project implementation" }), _jsx("li", { children: "\u2022 Quizzes and assessments" }), _jsx("li", { children: "\u2022 Downloadable resources and code" })] })] }) }) }))] }, module.id))) }) })] }, phase.id))) })] })), activeTab === 'instructor' && (_jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [_jsxs("div", { className: "lg:col-span-2", children: [_jsx("h2", { className: "text-2xl font-bold text-gray-900 dark:text-white mb-6", children: "Meet Your Instructor" }), _jsx("div", { className: "bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-6", children: _jsxs("div", { className: "flex items-start space-x-4", children: [_jsx("img", { src: learningPath.instructor.avatar, alt: learningPath.instructor.name, className: "w-20 h-20 rounded-full object-cover" }), _jsxs("div", { className: "flex-1", children: [_jsx("h3", { className: "text-xl font-semibold text-gray-900 dark:text-white mb-2", children: learningPath.instructor.name }), _jsx("p", { className: "text-gray-600 dark:text-gray-400 mb-4", children: learningPath.instructor.bio }), _jsxs("div", { className: "flex items-center space-x-6 text-sm", children: [_jsxs("div", { className: "flex items-center", children: [_jsx(Star, { className: "w-4 h-4 text-yellow-400 mr-1" }), _jsx("span", { className: "text-gray-900 dark:text-white font-medium", children: learningPath.instructor.rating }), _jsx("span", { className: "text-gray-500 dark:text-gray-400 ml-1", children: "instructor rating" })] }), _jsxs("div", { className: "flex items-center", children: [_jsx(Users, { className: "w-4 h-4 text-gray-400 mr-1" }), _jsx("span", { className: "text-gray-900 dark:text-white font-medium", children: learningPath.instructor.students.toLocaleString() }), _jsx("span", { className: "text-gray-500 dark:text-gray-400 ml-1", children: "students" })] }), _jsxs("div", { className: "flex items-center", children: [_jsx(BookOpen, { className: "w-4 h-4 text-gray-400 mr-1" }), _jsx("span", { className: "text-gray-900 dark:text-white font-medium", children: learningPath.instructor.courses }), _jsx("span", { className: "text-gray-500 dark:text-gray-400 ml-1", children: "courses" })] })] })] })] }) }), _jsx("h3", { className: "text-lg font-semibold text-gray-900 dark:text-white mb-4", children: "Instructor's Teaching Philosophy" }), _jsx("p", { className: "text-gray-600 dark:text-gray-400 leading-relaxed", children: "I believe in learning by doing. My courses are designed to be practical and hands-on, with real-world projects that you can add to your portfolio. I focus on teaching you not just how to code, but how to think like a developer and solve problems effectively." })] }), _jsx("div", { className: "space-y-6", children: _jsxs("div", { className: "bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6", children: [_jsx("h3", { className: "text-lg font-semibold text-gray-900 dark:text-white mb-4", children: "Instructor Stats" }), _jsxs("div", { className: "space-y-4", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsx("span", { className: "text-gray-600 dark:text-gray-400", children: "Total Students" }), _jsx("span", { className: "font-medium text-gray-900 dark:text-white", children: learningPath.instructor.students.toLocaleString() })] }), _jsxs("div", { className: "flex items-center justify-between", children: [_jsx("span", { className: "text-gray-600 dark:text-gray-400", children: "Courses Created" }), _jsx("span", { className: "font-medium text-gray-900 dark:text-white", children: learningPath.instructor.courses })] }), _jsxs("div", { className: "flex items-center justify-between", children: [_jsx("span", { className: "text-gray-600 dark:text-gray-400", children: "Average Rating" }), _jsxs("div", { className: "flex items-center", children: [_jsx(Star, { className: "w-4 h-4 text-yellow-400 mr-1" }), _jsx("span", { className: "font-medium text-gray-900 dark:text-white", children: learningPath.instructor.rating })] })] })] })] }) })] })), activeTab === 'reviews' && (_jsxs("div", { children: [_jsxs("div", { className: "flex items-center justify-between mb-6", children: [_jsx("h2", { className: "text-2xl font-bold text-gray-900 dark:text-white", children: "Student Reviews" }), _jsxs("div", { className: "flex items-center space-x-2", children: [_jsx(Star, { className: "w-5 h-5 text-yellow-400" }), _jsx("span", { className: "text-lg font-semibold text-gray-900 dark:text-white", children: learningPath.rating }), _jsxs("span", { className: "text-gray-500 dark:text-gray-400", children: ["(", learningPath.reviews.length, " reviews)"] })] })] }), _jsx("div", { className: "space-y-6", children: learningPath.reviews.map((review) => (_jsx("div", { className: "bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6", children: _jsxs("div", { className: "flex items-start space-x-4", children: [_jsx("img", { src: review.avatar, alt: review.user, className: "w-12 h-12 rounded-full object-cover" }), _jsxs("div", { className: "flex-1", children: [_jsxs("div", { className: "flex items-center justify-between mb-2", children: [_jsx("h4", { className: "font-semibold text-gray-900 dark:text-white", children: review.user }), _jsx("div", { className: "flex items-center", children: [...Array(5)].map((_, i) => (_jsx(Star, { className: `w-4 h-4 ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}` }, i))) })] }), _jsx("p", { className: "text-sm text-gray-500 dark:text-gray-400 mb-3", children: review.date }), _jsx("p", { className: "text-gray-600 dark:text-gray-400 leading-relaxed", children: review.comment })] })] }) }, review.id))) })] }))] })] }));
};
export default LearningPathDetail;

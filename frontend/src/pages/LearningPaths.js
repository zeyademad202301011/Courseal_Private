import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import { BookOpen, Target, TrendingUp, Award, Users, ArrowRight, CheckCircle, Star } from 'lucide-react';
const LearningPaths = () => {
    const learningPaths = [
        {
            id: 1,
            title: 'Web Development Mastery',
            description: 'From HTML basics to full-stack development with modern frameworks',
            duration: '6 months',
            courses: 24,
            students: 15420,
            rating: 4.8,
            level: 'Beginner to Advanced',
            skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Database'],
            price: 299,
            originalPrice: 599,
            image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop',
            progress: 0,
            isPopular: true
        },
        {
            id: 2,
            title: 'Data Science & Analytics',
            description: 'Master data analysis, machine learning, and statistical modeling',
            duration: '8 months',
            courses: 32,
            students: 12850,
            rating: 4.9,
            level: 'Intermediate to Advanced',
            skills: ['Python', 'Statistics', 'Machine Learning', 'SQL', 'Data Visualization'],
            price: 399,
            originalPrice: 799,
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
            progress: 0,
            isPopular: false
        },
        {
            id: 3,
            title: 'Digital Marketing Strategy',
            description: 'Learn modern marketing techniques and grow your business',
            duration: '4 months',
            courses: 18,
            students: 22100,
            rating: 4.7,
            level: 'All Levels',
            skills: ['SEO', 'Social Media', 'Content Marketing', 'Analytics', 'PPC'],
            price: 199,
            originalPrice: 399,
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
            progress: 0,
            isPopular: true
        },
        {
            id: 4,
            title: 'Mobile App Development',
            description: 'Build iOS and Android apps with React Native and Flutter',
            duration: '5 months',
            courses: 20,
            students: 9850,
            rating: 4.6,
            level: 'Intermediate',
            skills: ['React Native', 'Flutter', 'Mobile UI/UX', 'App Store', 'Firebase'],
            price: 349,
            originalPrice: 699,
            image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop',
            progress: 0,
            isPopular: false
        }
    ];
    return (_jsxs("div", { className: "min-h-screen bg-gray-50 dark:bg-gray-900", children: [_jsxs("section", { className: "relative bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800 overflow-hidden", children: [_jsx("div", { className: "absolute inset-0 opacity-20", children: _jsx("div", { className: "absolute inset-0", style: {
                                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                                backgroundSize: '60px 60px'
                            } }) }), _jsx("div", { className: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20", children: _jsxs("div", { className: "text-center", children: [_jsx("h1", { className: "text-4xl lg:text-6xl font-bold text-white mb-6", children: "Learning Paths" }), _jsx("p", { className: "text-xl text-purple-100 mb-10 max-w-3xl mx-auto", children: "Structured learning journeys designed to take you from beginner to expert in your chosen field" }), _jsxs("div", { className: "flex flex-wrap justify-center gap-4", children: [_jsxs("div", { className: "flex items-center text-white/90", children: [_jsx(Target, { className: "w-5 h-5 mr-2" }), _jsx("span", { children: "Structured Curriculum" })] }), _jsxs("div", { className: "flex items-center text-white/90", children: [_jsx(TrendingUp, { className: "w-5 h-5 mr-2" }), _jsx("span", { children: "Progressive Learning" })] }), _jsxs("div", { className: "flex items-center text-white/90", children: [_jsx(Award, { className: "w-5 h-5 mr-2" }), _jsx("span", { children: "Certification Ready" })] })] })] }) })] }), _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12", children: [_jsxs("div", { className: "mb-12", children: [_jsx("h2", { className: "text-3xl font-bold text-gray-900 dark:text-white mb-8", children: "Featured Learning Paths" }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-8", children: learningPaths.map((path) => (_jsxs("div", { className: "bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2", children: [_jsxs("div", { className: "relative", children: [_jsx("img", { src: path.image, alt: path.title, className: "w-full h-48 object-cover" }), path.isPopular && (_jsx("div", { className: "absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold", children: "Popular" })), _jsx("div", { className: "absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm", children: path.duration })] }), _jsxs("div", { className: "p-6", children: [_jsx("h3", { className: "text-xl font-bold text-gray-900 dark:text-white mb-2", children: path.title }), _jsx("p", { className: "text-gray-600 dark:text-gray-400 mb-4", children: path.description }), _jsx("div", { className: "flex items-center justify-between mb-4", children: _jsxs("div", { className: "flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400", children: [_jsxs("div", { className: "flex items-center", children: [_jsx(BookOpen, { className: "w-4 h-4 mr-1" }), path.courses, " courses"] }), _jsxs("div", { className: "flex items-center", children: [_jsx(Users, { className: "w-4 h-4 mr-1" }), path.students.toLocaleString()] }), _jsxs("div", { className: "flex items-center", children: [_jsx(Star, { className: "w-4 h-4 mr-1 text-yellow-500" }), path.rating] })] }) }), _jsx("div", { className: "mb-4", children: _jsxs("span", { className: "text-sm font-semibold text-gray-700 dark:text-gray-300", children: ["Level: ", path.level] }) }), _jsxs("div", { className: "mb-6", children: [_jsx("h4", { className: "text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2", children: "Skills you'll learn:" }), _jsx("div", { className: "flex flex-wrap gap-2", children: path.skills.map((skill, index) => (_jsx("span", { className: "px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-xs font-medium", children: skill }, index))) })] }), _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { className: "flex items-center space-x-2", children: [_jsxs("span", { className: "text-2xl font-bold text-gray-900 dark:text-white", children: ["$", path.price] }), _jsxs("span", { className: "text-lg text-gray-500 line-through", children: ["$", path.originalPrice] })] }), _jsxs(Link, { to: `/learning-paths/${path.id}`, className: "bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-xl font-medium transition-colors duration-200 flex items-center", children: ["Start Path", _jsx(ArrowRight, { className: "w-4 h-4 ml-2" })] })] })] })] }, path.id))) })] }), _jsxs("div", { className: "bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-12", children: [_jsx("h2", { className: "text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center", children: "How Learning Paths Work" }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8", children: [_jsxs("div", { className: "text-center", children: [_jsx("div", { className: "w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4", children: _jsx(BookOpen, { className: "w-8 h-8 text-purple-600" }) }), _jsx("h3", { className: "text-xl font-semibold text-gray-900 dark:text-white mb-2", children: "Structured Learning" }), _jsx("p", { className: "text-gray-600 dark:text-gray-400", children: "Follow a carefully designed curriculum that builds your skills progressively" })] }), _jsxs("div", { className: "text-center", children: [_jsx("div", { className: "w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4", children: _jsx(CheckCircle, { className: "w-8 h-8 text-blue-600" }) }), _jsx("h3", { className: "text-xl font-semibold text-gray-900 dark:text-white mb-2", children: "Hands-on Projects" }), _jsx("p", { className: "text-gray-600 dark:text-gray-400", children: "Apply what you learn with real-world projects and practical exercises" })] }), _jsxs("div", { className: "text-center", children: [_jsx("div", { className: "w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4", children: _jsx(Award, { className: "w-8 h-8 text-green-600" }) }), _jsx("h3", { className: "text-xl font-semibold text-gray-900 dark:text-white mb-2", children: "Get Certified" }), _jsx("p", { className: "text-gray-600 dark:text-gray-400", children: "Earn certificates and credentials to showcase your new skills" })] })] })] })] })] }));
};
export default LearningPaths;

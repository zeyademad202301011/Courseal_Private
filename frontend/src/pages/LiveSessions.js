import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Calendar, Clock, Users, Play, Bookmark, Share2, Star, Mic, Camera } from 'lucide-react';
const LiveSessions = () => {
    const upcomingSessions = [
        {
            id: 1,
            title: 'Advanced React Patterns',
            instructor: {
                name: 'Dr. Sarah Chen',
                avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
                rating: 4.9,
                students: 1247
            },
            date: '2024-01-20',
            time: '14:00',
            duration: '90 min',
            attendees: 156,
            maxAttendees: 200,
            price: 29.99,
            free: false,
            tags: ['React', 'Advanced', 'Live Coding'],
            description: 'Join us for an interactive session where we\'ll explore advanced React patterns including render props, higher-order components, and custom hooks.',
            isLive: false,
            thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop'
        },
        {
            id: 2,
            title: 'Machine Learning Fundamentals',
            instructor: {
                name: 'Prof. Michael Rodriguez',
                avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
                rating: 4.8,
                students: 892
            },
            date: '2024-01-22',
            time: '16:00',
            duration: '120 min',
            attendees: 89,
            maxAttendees: 150,
            price: 0,
            free: true,
            tags: ['Machine Learning', 'Python', 'Beginner'],
            description: 'A comprehensive introduction to machine learning concepts, algorithms, and practical applications using Python.',
            isLive: false,
            thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop'
        },
        {
            id: 3,
            title: 'UI/UX Design Workshop',
            instructor: {
                name: 'Alex Thompson',
                avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
                rating: 4.7,
                students: 567
            },
            date: '2024-01-18',
            time: '10:00',
            duration: '60 min',
            attendees: 234,
            maxAttendees: 300,
            price: 19.99,
            free: false,
            tags: ['Design', 'UX', 'Workshop'],
            description: 'Learn the fundamentals of user interface and user experience design through hands-on exercises and real-world examples.',
            isLive: true,
            thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop'
        }
    ];
    const pastSessions = [
        {
            id: 4,
            title: 'JavaScript ES6+ Features',
            instructor: 'David Wilson',
            date: '2024-01-15',
            duration: '75 min',
            attendees: 189,
            rating: 4.9,
            thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=250&fit=crop'
        },
        {
            id: 5,
            title: 'Database Design Principles',
            instructor: 'Lisa Park',
            date: '2024-01-12',
            duration: '90 min',
            attendees: 145,
            rating: 4.8,
            thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400&h=250&fit=crop'
        }
    ];
    return (_jsxs("div", { className: "min-h-screen bg-gray-50 dark:bg-gray-900", children: [_jsx("div", { className: "bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6", children: [_jsx("h1", { className: "text-3xl font-bold text-gray-900 dark:text-white", children: "Live Sessions" }), _jsx("p", { className: "text-gray-600 dark:text-gray-400 mt-2", children: "Join interactive live sessions with expert instructors and fellow learners" })] }) }), _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8", children: [_jsx("div", { className: "bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-6 mb-8 text-white", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { className: "flex items-center space-x-3", children: [_jsx("div", { className: "w-3 h-3 bg-white rounded-full animate-pulse" }), _jsx("span", { className: "font-semibold", children: "LIVE NOW" })] }), _jsxs("div", { className: "flex items-center space-x-4", children: [_jsx("span", { className: "text-sm", children: "UI/UX Design Workshop" }), _jsx("button", { className: "bg-white text-red-600 px-4 py-2 rounded-xl font-medium hover:bg-gray-100 transition-colors", children: "Join Now" })] })] }) }), _jsxs("div", { className: "mb-12", children: [_jsx("h2", { className: "text-2xl font-bold text-gray-900 dark:text-white mb-6", children: "Upcoming Sessions" }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: upcomingSessions.map((session) => (_jsxs("div", { className: "bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2", children: [_jsxs("div", { className: "relative", children: [_jsx("img", { src: session.thumbnail, alt: session.title, className: "w-full h-48 object-cover" }), session.isLive && (_jsxs("div", { className: "absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center", children: [_jsx("div", { className: "w-2 h-2 bg-white rounded-full mr-2 animate-pulse" }), "LIVE"] })), _jsx("div", { className: "absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm", children: session.duration }), _jsx("button", { className: "absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center", children: _jsx(Play, { className: "w-12 h-12 text-white" }) })] }), _jsxs("div", { className: "p-6", children: [_jsxs("div", { className: "flex items-center justify-between mb-3", children: [_jsx("h3", { className: "text-lg font-bold text-gray-900 dark:text-white", children: session.title }), _jsxs("div", { className: "flex space-x-2", children: [_jsx("button", { className: "p-2 text-gray-500 hover:text-blue-600 transition-colors", children: _jsx(Bookmark, { className: "w-4 h-4" }) }), _jsx("button", { className: "p-2 text-gray-500 hover:text-green-600 transition-colors", children: _jsx(Share2, { className: "w-4 h-4" }) })] })] }), _jsxs("div", { className: "flex items-center space-x-3 mb-4", children: [_jsx("img", { src: session.instructor.avatar, alt: session.instructor.name, className: "w-8 h-8 rounded-full" }), _jsxs("div", { children: [_jsx("p", { className: "font-medium text-gray-900 dark:text-white text-sm", children: session.instructor.name }), _jsxs("div", { className: "flex items-center space-x-2 text-xs text-gray-600 dark:text-gray-400", children: [_jsx(Star, { className: "w-3 h-3 text-yellow-500" }), _jsx("span", { children: session.instructor.rating }), _jsx("span", { children: "\u2022" }), _jsxs("span", { children: [session.instructor.students, " students"] })] })] })] }), _jsx("p", { className: "text-gray-600 dark:text-gray-400 text-sm mb-4", children: session.description }), _jsx("div", { className: "flex flex-wrap gap-2 mb-4", children: session.tags.map((tag, index) => (_jsx("span", { className: "px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-xs font-medium", children: tag }, index))) }), _jsxs("div", { className: "flex items-center justify-between mb-4", children: [_jsxs("div", { className: "flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400", children: [_jsxs("div", { className: "flex items-center", children: [_jsx(Calendar, { className: "w-4 h-4 mr-1" }), new Date(session.date).toLocaleDateString()] }), _jsxs("div", { className: "flex items-center", children: [_jsx(Clock, { className: "w-4 h-4 mr-1" }), session.time] })] }), _jsxs("div", { className: "flex items-center text-sm text-gray-600 dark:text-gray-400", children: [_jsx(Users, { className: "w-4 h-4 mr-1" }), session.attendees, "/", session.maxAttendees] })] }), _jsxs("div", { className: "flex items-center justify-between", children: [_jsx("div", { className: "flex items-center space-x-2", children: session.free ? (_jsx("span", { className: "text-green-600 font-semibold", children: "Free" })) : (_jsx(_Fragment, { children: _jsxs("span", { className: "text-2xl font-bold text-gray-900 dark:text-white", children: ["$", session.price] }) })) }), _jsx("button", { className: `px-6 py-2 rounded-xl font-medium transition-colors duration-200 ${session.isLive
                                                                ? 'bg-red-600 hover:bg-red-700 text-white'
                                                                : 'bg-blue-600 hover:bg-blue-700 text-white'}`, children: session.isLive ? 'Join Live' : 'Register' })] })] })] }, session.id))) })] }), _jsxs("div", { className: "mb-12", children: [_jsx("h2", { className: "text-2xl font-bold text-gray-900 dark:text-white mb-6", children: "Past Sessions" }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: pastSessions.map((session) => (_jsxs("div", { className: "bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden", children: [_jsxs("div", { className: "relative", children: [_jsx("img", { src: session.thumbnail, alt: session.title, className: "w-full h-48 object-cover" }), _jsx("div", { className: "absolute inset-0 bg-black/20 flex items-center justify-center", children: _jsx(Play, { className: "w-12 h-12 text-white" }) })] }), _jsxs("div", { className: "p-6", children: [_jsx("h3", { className: "text-lg font-bold text-gray-900 dark:text-white mb-2", children: session.title }), _jsxs("div", { className: "flex items-center justify-between mb-3", children: [_jsx("p", { className: "text-sm text-gray-600 dark:text-gray-400", children: session.instructor }), _jsxs("div", { className: "flex items-center text-sm text-gray-600 dark:text-gray-400", children: [_jsx(Star, { className: "w-4 h-4 text-yellow-500 mr-1" }), session.rating] })] }), _jsxs("div", { className: "flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-4", children: [_jsxs("div", { className: "flex items-center", children: [_jsx(Calendar, { className: "w-4 h-4 mr-1" }), new Date(session.date).toLocaleDateString()] }), _jsxs("div", { className: "flex items-center", children: [_jsx(Clock, { className: "w-4 h-4 mr-1" }), session.duration] })] }), _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("span", { className: "text-sm text-gray-600 dark:text-gray-400", children: [session.attendees, " attendees"] }), _jsx("button", { className: "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors", children: "Watch Replay" })] })] })] }, session.id))) })] }), _jsxs("div", { className: "bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8", children: [_jsx("h2", { className: "text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center", children: "Why Join Live Sessions?" }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8", children: [_jsxs("div", { className: "text-center", children: [_jsx("div", { className: "w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4", children: _jsx(Mic, { className: "w-8 h-8 text-blue-600" }) }), _jsx("h3", { className: "text-xl font-semibold text-gray-900 dark:text-white mb-2", children: "Interactive Learning" }), _jsx("p", { className: "text-gray-600 dark:text-gray-400", children: "Ask questions in real-time and get immediate feedback from instructors" })] }), _jsxs("div", { className: "text-center", children: [_jsx("div", { className: "w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4", children: _jsx(Users, { className: "w-8 h-8 text-green-600" }) }), _jsx("h3", { className: "text-xl font-semibold text-gray-900 dark:text-white mb-2", children: "Community Experience" }), _jsx("p", { className: "text-gray-600 dark:text-gray-400", children: "Connect with fellow learners and build your professional network" })] }), _jsxs("div", { className: "text-center", children: [_jsx("div", { className: "w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4", children: _jsx(Camera, { className: "w-8 h-8 text-purple-600" }) }), _jsx("h3", { className: "text-xl font-semibold text-gray-900 dark:text-white mb-2", children: "Hands-on Practice" }), _jsx("p", { className: "text-gray-600 dark:text-gray-400", children: "Follow along with live coding sessions and practical demonstrations" })] })] })] })] })] }));
};
export default LiveSessions;

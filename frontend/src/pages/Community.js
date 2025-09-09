import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { MessageCircle, TrendingUp, Heart, Share2, Bookmark, MoreHorizontal, Send, Smile, Image, Link } from 'lucide-react';
const Community = () => {
    const communityPosts = [
        {
            id: 1,
            author: {
                name: 'Sarah Johnson',
                avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
                role: 'Student',
                verified: true
            },
            content: 'Just completed the React Fundamentals course! 🎉 The hands-on projects really helped me understand the concepts better. Highly recommend for anyone starting with React!',
            image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop',
            likes: 124,
            comments: 23,
            shares: 8,
            timestamp: '2 hours ago',
            tags: ['React', 'JavaScript', 'Web Development']
        },
        {
            id: 2,
            author: {
                name: 'Mike Chen',
                avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
                role: 'Instructor',
                verified: true
            },
            content: 'Excited to announce my new course on Advanced Data Structures! This will cover everything from basic arrays to complex tree structures. Who\'s ready to level up their programming skills? 💪',
            image: null,
            likes: 89,
            comments: 15,
            shares: 12,
            timestamp: '5 hours ago',
            tags: ['Data Structures', 'Algorithms', 'Programming']
        },
        {
            id: 3,
            author: {
                name: 'Emily Davis',
                avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
                role: 'Student',
                verified: false
            },
            content: 'Looking for study buddies for the Machine Learning course! Anyone in the EST timezone want to form a study group? We can meet weekly to discuss concepts and work on projects together.',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
            likes: 67,
            comments: 31,
            shares: 5,
            timestamp: '1 day ago',
            tags: ['Machine Learning', 'Study Group', 'Collaboration']
        }
    ];
    const trendingTopics = [
        { name: 'React Hooks', posts: 156, trending: true },
        { name: 'Python for Data Science', posts: 89, trending: true },
        { name: 'UI/UX Design', posts: 234, trending: false },
        { name: 'Mobile Development', posts: 67, trending: false },
        { name: 'DevOps Practices', posts: 45, trending: true }
    ];
    return (_jsxs("div", { className: "min-h-screen bg-gray-50 dark:bg-gray-900", children: [_jsx("div", { className: "bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6", children: [_jsx("h1", { className: "text-3xl font-bold text-gray-900 dark:text-white", children: "Community" }), _jsx("p", { className: "text-gray-600 dark:text-gray-400 mt-2", children: "Connect with fellow learners, share your progress, and get inspired" })] }) }), _jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8", children: _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-4 gap-8", children: [_jsxs("div", { className: "lg:col-span-1 space-y-6", children: [_jsxs("div", { className: "bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6", children: [_jsx("h3", { className: "text-lg font-semibold text-gray-900 dark:text-white mb-4", children: "Share Your Progress" }), _jsxs("div", { className: "space-y-3", children: [_jsx("textarea", { placeholder: "What's on your mind?", className: "w-full p-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none", rows: 3 }), _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { className: "flex space-x-2", children: [_jsx("button", { className: "p-2 text-gray-500 hover:text-blue-600 transition-colors", children: _jsx(Image, { className: "w-5 h-5" }) }), _jsx("button", { className: "p-2 text-gray-500 hover:text-blue-600 transition-colors", children: _jsx(Link, { className: "w-5 h-5" }) }), _jsx("button", { className: "p-2 text-gray-500 hover:text-blue-600 transition-colors", children: _jsx(Smile, { className: "w-5 h-5" }) })] }), _jsxs("button", { className: "bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-medium transition-colors duration-200 flex items-center", children: [_jsx(Send, { className: "w-4 h-4 mr-2" }), "Post"] })] })] })] }), _jsxs("div", { className: "bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6", children: [_jsx("h3", { className: "text-lg font-semibold text-gray-900 dark:text-white mb-4", children: "Trending Topics" }), _jsx("div", { className: "space-y-3", children: trendingTopics.map((topic, index) => (_jsxs("div", { className: "flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors cursor-pointer", children: [_jsxs("div", { children: [_jsx("p", { className: "font-medium text-gray-900 dark:text-white", children: topic.name }), _jsxs("p", { className: "text-sm text-gray-600 dark:text-gray-400", children: [topic.posts, " posts"] })] }), topic.trending && (_jsx(TrendingUp, { className: "w-4 h-4 text-orange-500" }))] }, index))) })] }), _jsxs("div", { className: "bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6", children: [_jsx("h3", { className: "text-lg font-semibold text-gray-900 dark:text-white mb-4", children: "Community Stats" }), _jsxs("div", { className: "space-y-4", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsx("span", { className: "text-gray-600 dark:text-gray-400", children: "Active Learners" }), _jsx("span", { className: "font-semibold text-gray-900 dark:text-white", children: "12,847" })] }), _jsxs("div", { className: "flex items-center justify-between", children: [_jsx("span", { className: "text-gray-600 dark:text-gray-400", children: "Posts Today" }), _jsx("span", { className: "font-semibold text-gray-900 dark:text-white", children: "234" })] }), _jsxs("div", { className: "flex items-center justify-between", children: [_jsx("span", { className: "text-gray-600 dark:text-gray-400", children: "Study Groups" }), _jsx("span", { className: "font-semibold text-gray-900 dark:text-white", children: "156" })] })] })] })] }), _jsx("div", { className: "lg:col-span-3", children: _jsx("div", { className: "space-y-6", children: communityPosts.map((post) => (_jsxs("div", { className: "bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden", children: [_jsx("div", { className: "p-6 border-b border-gray-200 dark:border-gray-700", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { className: "flex items-center space-x-3", children: [_jsx("img", { src: post.author.avatar, alt: post.author.name, className: "w-10 h-10 rounded-full" }), _jsxs("div", { children: [_jsxs("div", { className: "flex items-center space-x-2", children: [_jsx("h3", { className: "font-semibold text-gray-900 dark:text-white", children: post.author.name }), post.author.verified && (_jsx("div", { className: "w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center", children: _jsx("span", { className: "text-white text-xs", children: "\u2713" }) }))] }), _jsxs("div", { className: "flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400", children: [_jsx("span", { children: post.author.role }), _jsx("span", { children: "\u2022" }), _jsx("span", { children: post.timestamp })] })] })] }), _jsx("button", { className: "p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors", children: _jsx(MoreHorizontal, { className: "w-5 h-5" }) })] }) }), _jsxs("div", { className: "p-6", children: [_jsx("p", { className: "text-gray-900 dark:text-white mb-4", children: post.content }), post.image && (_jsx("img", { src: post.image, alt: "Post content", className: "w-full rounded-xl mb-4" })), _jsx("div", { className: "flex flex-wrap gap-2 mb-4", children: post.tags.map((tag, index) => (_jsxs("span", { className: "px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-xs font-medium", children: ["#", tag] }, index))) }), _jsxs("div", { className: "flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700", children: [_jsxs("div", { className: "flex items-center space-x-6", children: [_jsxs("button", { className: "flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-red-500 transition-colors", children: [_jsx(Heart, { className: "w-5 h-5" }), _jsx("span", { children: post.likes })] }), _jsxs("button", { className: "flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors", children: [_jsx(MessageCircle, { className: "w-5 h-5" }), _jsx("span", { children: post.comments })] }), _jsxs("button", { className: "flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-green-500 transition-colors", children: [_jsx(Share2, { className: "w-5 h-5" }), _jsx("span", { children: post.shares })] })] }), _jsx("button", { className: "text-gray-600 dark:text-gray-400 hover:text-yellow-500 transition-colors", children: _jsx(Bookmark, { className: "w-5 h-5" }) })] })] })] }, post.id))) }) })] }) })] }));
};
export default Community;

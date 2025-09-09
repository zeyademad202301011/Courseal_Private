import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { DollarSign, TrendingUp, Users, BarChart3, ArrowUpRight, Download, Eye, Wallet } from 'lucide-react';
const Earnings = () => {
    const earningsData = {
        totalEarnings: 15420.50,
        thisMonth: 3240.75,
        lastMonth: 2890.30,
        totalStudents: 1247,
        totalCourses: 8,
        monthlyGrowth: 12.1
    };
    const recentTransactions = [
        {
            id: 1,
            course: 'Advanced React Development',
            student: 'Sarah Johnson',
            amount: 89.99,
            date: '2024-01-15',
            status: 'completed'
        },
        {
            id: 2,
            course: 'Web Development Bootcamp',
            student: 'Mike Chen',
            amount: 199.99,
            date: '2024-01-14',
            status: 'completed'
        },
        {
            id: 3,
            course: 'JavaScript Fundamentals',
            student: 'Emily Davis',
            amount: 49.99,
            date: '2024-01-13',
            status: 'pending'
        },
        {
            id: 4,
            course: 'CSS Mastery Course',
            student: 'Alex Thompson',
            amount: 79.99,
            date: '2024-01-12',
            status: 'completed'
        }
    ];
    const monthlyEarnings = [
        { month: 'Jan', earnings: 3240 },
        { month: 'Feb', earnings: 2890 },
        { month: 'Mar', earnings: 3150 },
        { month: 'Apr', earnings: 2980 },
        { month: 'May', earnings: 3420 },
        { month: 'Jun', earnings: 3780 }
    ];
    return (_jsxs("div", { className: "min-h-screen bg-gray-50 dark:bg-gray-900", children: [_jsx("div", { className: "bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6", children: [_jsx("h1", { className: "text-3xl font-bold text-gray-900 dark:text-white", children: "Earnings Dashboard" }), _jsx("p", { className: "text-gray-600 dark:text-gray-400 mt-2", children: "Track your course earnings and financial performance" })] }) }), _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8", children: [_jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8", children: [_jsx("div", { className: "bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm font-medium text-gray-600 dark:text-gray-400", children: "Total Earnings" }), _jsxs("p", { className: "text-2xl font-bold text-gray-900 dark:text-white", children: ["$", earningsData.totalEarnings.toLocaleString()] })] }), _jsx("div", { className: "w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center", children: _jsx(DollarSign, { className: "w-6 h-6 text-green-600" }) })] }) }), _jsx("div", { className: "bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm font-medium text-gray-600 dark:text-gray-400", children: "This Month" }), _jsxs("p", { className: "text-2xl font-bold text-gray-900 dark:text-white", children: ["$", earningsData.thisMonth.toLocaleString()] }), _jsxs("p", { className: "text-sm text-green-600 flex items-center", children: [_jsx(ArrowUpRight, { className: "w-4 h-4 mr-1" }), "+", earningsData.monthlyGrowth, "%"] })] }), _jsx("div", { className: "w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center", children: _jsx(TrendingUp, { className: "w-6 h-6 text-blue-600" }) })] }) }), _jsx("div", { className: "bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm font-medium text-gray-600 dark:text-gray-400", children: "Total Students" }), _jsx("p", { className: "text-2xl font-bold text-gray-900 dark:text-white", children: earningsData.totalStudents.toLocaleString() })] }), _jsx("div", { className: "w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center", children: _jsx(Users, { className: "w-6 h-6 text-purple-600" }) })] }) }), _jsx("div", { className: "bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm font-medium text-gray-600 dark:text-gray-400", children: "Active Courses" }), _jsx("p", { className: "text-2xl font-bold text-gray-900 dark:text-white", children: earningsData.totalCourses })] }), _jsx("div", { className: "w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center", children: _jsx(BarChart3, { className: "w-6 h-6 text-orange-600" }) })] }) })] }), _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-8", children: [_jsxs("div", { className: "bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6", children: [_jsxs("div", { className: "flex items-center justify-between mb-6", children: [_jsx("h2", { className: "text-xl font-bold text-gray-900 dark:text-white", children: "Recent Transactions" }), _jsx("button", { className: "text-blue-600 hover:text-blue-700 text-sm font-medium", children: "View All" })] }), _jsx("div", { className: "space-y-4", children: recentTransactions.map((transaction) => (_jsxs("div", { className: "flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl", children: [_jsxs("div", { className: "flex-1", children: [_jsx("h3", { className: "font-semibold text-gray-900 dark:text-white", children: transaction.course }), _jsx("p", { className: "text-sm text-gray-600 dark:text-gray-400", children: transaction.student }), _jsx("p", { className: "text-xs text-gray-500 dark:text-gray-500", children: new Date(transaction.date).toLocaleDateString() })] }), _jsxs("div", { className: "text-right", children: [_jsxs("p", { className: "font-semibold text-gray-900 dark:text-white", children: ["$", transaction.amount] }), _jsx("span", { className: `text-xs px-2 py-1 rounded-full ${transaction.status === 'completed'
                                                                ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                                                                : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'}`, children: transaction.status })] })] }, transaction.id))) })] }), _jsxs("div", { className: "bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6", children: [_jsx("h2", { className: "text-xl font-bold text-gray-900 dark:text-white mb-6", children: "Monthly Earnings" }), _jsx("div", { className: "space-y-4", children: monthlyEarnings.map((item, index) => (_jsxs("div", { className: "flex items-center justify-between", children: [_jsx("span", { className: "text-sm font-medium text-gray-600 dark:text-gray-400", children: item.month }), _jsxs("div", { className: "flex items-center space-x-2", children: [_jsx("div", { className: "w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2", children: _jsx("div", { className: "bg-blue-600 h-2 rounded-full", style: { width: `${(item.earnings / 4000) * 100}%` } }) }), _jsxs("span", { className: "text-sm font-semibold text-gray-900 dark:text-white", children: ["$", item.earnings.toLocaleString()] })] })] }, index))) })] })] }), _jsxs("div", { className: "mt-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6", children: [_jsx("h2", { className: "text-xl font-bold text-gray-900 dark:text-white mb-6", children: "Quick Actions" }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: [_jsxs("button", { className: "flex items-center justify-center space-x-2 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-xl hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors duration-200", children: [_jsx(Download, { className: "w-5 h-5 text-blue-600" }), _jsx("span", { className: "font-medium text-blue-600", children: "Download Report" })] }), _jsxs("button", { className: "flex items-center justify-center space-x-2 p-4 bg-green-50 dark:bg-green-900/30 rounded-xl hover:bg-green-100 dark:hover:bg-green-900/50 transition-colors duration-200", children: [_jsx(Wallet, { className: "w-5 h-5 text-green-600" }), _jsx("span", { className: "font-medium text-green-600", children: "Withdraw Funds" })] }), _jsxs("button", { className: "flex items-center justify-center space-x-2 p-4 bg-purple-50 dark:bg-purple-900/30 rounded-xl hover:bg-purple-100 dark:hover:bg-purple-900/50 transition-colors duration-200", children: [_jsx(Eye, { className: "w-5 h-5 text-purple-600" }), _jsx("span", { className: "font-medium text-purple-600", children: "View Analytics" })] })] })] })] })] }));
};
export default Earnings;

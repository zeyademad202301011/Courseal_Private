import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Users, MessageSquare, Heart, TrendingUp, Eye, Edit, Trash2, Plus, Search, Download, DollarSign, UserCheck, Activity, User as UserIcon, BookOpen } from 'lucide-react';
import { apiClient } from '@/lib/api';
import { Link } from 'react-router-dom';
import SimpleChart from '@/components/SimpleChart';
import ViewEditModal from '@/components/ViewEditModal';
const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedItem, setSelectedItem] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [deleteType, setDeleteType] = useState('user');
    const [showViewEditModal, setShowViewEditModal] = useState(false);
    const [viewEditType, setViewEditType] = useState('user');
    const [viewEditData, setViewEditData] = useState(null);
    const queryClient = useQueryClient();
    // Fetch all data for admin dashboard
    const { data: users, isLoading: usersLoading } = useQuery({
        queryKey: ['admin-users'],
        queryFn: () => apiClient.getAdminUsers(),
        enabled: activeTab === 'users',
    });
    const { data: courses, isLoading: coursesLoading } = useQuery({
        queryKey: ['admin-courses'],
        queryFn: () => apiClient.getAdminCourses(),
        enabled: activeTab === 'courses',
    });
    const { data: messages, isLoading: messagesLoading } = useQuery({
        queryKey: ['admin-messages'],
        queryFn: () => apiClient.getAdminMessages(),
        enabled: activeTab === 'messages',
    });
    const { data: favorites, isLoading: favoritesLoading } = useQuery({
        queryKey: ['admin-favorites'],
        queryFn: () => apiClient.getAdminFavorites(),
        enabled: activeTab === 'favorites',
    });
    const { data: stats } = useQuery({
        queryKey: ['admin-stats'],
        queryFn: () => apiClient.getAdminStats(),
        enabled: activeTab === 'overview',
    });
    // Delete mutations
    const deleteUserMutation = useMutation({
        mutationFn: (userId) => apiClient.deleteUser(userId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-users'] });
            queryClient.invalidateQueries({ queryKey: ['admin-stats'] });
            setShowDeleteModal(false);
        },
    });
    const deleteCourseMutation = useMutation({
        mutationFn: (courseId) => apiClient.deleteAdminCourse(courseId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-courses'] });
            queryClient.invalidateQueries({ queryKey: ['admin-stats'] });
            setShowDeleteModal(false);
        },
    });
    const deleteMessageMutation = useMutation({
        mutationFn: (messageId) => apiClient.deleteMessage(messageId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-messages'] });
            queryClient.invalidateQueries({ queryKey: ['admin-stats'] });
            setShowDeleteModal(false);
        },
    });
    const deleteFavoriteMutation = useMutation({
        mutationFn: (favoriteId) => apiClient.deleteFavorite(favoriteId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-favorites'] });
            queryClient.invalidateQueries({ queryKey: ['admin-stats'] });
            setShowDeleteModal(false);
        },
    });
    // Update mutations
    const updateUserMutation = useMutation({
        mutationFn: (data) => apiClient.updateAdminUser(data._id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-users'] });
            queryClient.invalidateQueries({ queryKey: ['admin-stats'] });
            setShowViewEditModal(false);
        },
    });
    const updateCourseMutation = useMutation({
        mutationFn: (data) => apiClient.updateAdminCourse(data._id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-courses'] });
            queryClient.invalidateQueries({ queryKey: ['admin-stats'] });
            setShowViewEditModal(false);
        },
    });
    // Real stats from API
    const realStats = [
        {
            title: 'Total Users',
            value: stats?.data?.total_users || '0',
            icon: Users,
            color: 'bg-blue-500',
            change: '+12%',
            changeType: 'positive'
        },
        {
            title: 'Active Courses',
            value: stats?.data?.total_courses || '0',
            icon: BookOpen,
            color: 'bg-green-500',
            change: '+8%',
            changeType: 'positive'
        },
        {
            title: 'Messages',
            value: stats?.data?.total_messages || '0',
            icon: MessageSquare,
            color: 'bg-purple-500',
            change: '+15%',
            changeType: 'positive'
        },
        {
            title: 'Favorites',
            value: stats?.data?.total_favorites || '0',
            icon: Heart,
            color: 'bg-red-500',
            change: '+5%',
            changeType: 'positive'
        },
    ];
    const tabs = [
        { id: 'overview', name: 'Overview', icon: TrendingUp },
        { id: 'users', name: 'Users', icon: Users },
        { id: 'courses', name: 'Courses', icon: BookOpen },
        { id: 'messages', name: 'Messages', icon: MessageSquare },
        { id: 'favorites', name: 'Favorites', icon: Heart },
    ];
    const filteredUsers = users?.data?.filter((user) => user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())) || [];
    const filteredCourses = courses?.data?.filter((course) => course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.category.toLowerCase().includes(searchTerm.toLowerCase())) || [];
    const handleDelete = (item, type) => {
        // Check if item exists and has a valid _id
        if (!item) {
            console.error('Cannot delete item: item is null or undefined');
            return;
        }
        // Debug: Log the item to see its structure
        console.log('Delete item:', item);
        console.log('Item _id:', item._id);
        console.log('Item id:', item.id);
        // Check for both _id and id (MongoDB vs Eloquent)
        const itemId = item._id || item.id;
        if (!itemId || typeof itemId !== 'string' || itemId.trim() === '') {
            console.error('Cannot delete item: missing or invalid id', item);
            return;
        }
        setSelectedItem(item);
        setDeleteType(type);
        setShowDeleteModal(true);
    };
    const handleViewEdit = (item, type) => {
        setViewEditData(item);
        setViewEditType(type);
        setShowViewEditModal(true);
    };
    const handleSaveItem = (data) => {
        if (viewEditType === 'user') {
            updateUserMutation.mutate(data);
        }
        else {
            updateCourseMutation.mutate(data);
        }
    };
    // Generate real chart data from database
    const generateChartData = () => {
        const userGrowthData = [0, 0, 0, 0, 0, 0]; // 6 months
        const courseCategoriesData = [0, 0, 0, 0, 0]; // 5 categories
        const courseCategoriesLabels = ['Technology', 'Marketing', 'Design', 'Sales', 'Other'];
        // Calculate user growth over last 6 months
        if (users?.data) {
            const now = new Date();
            const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);
            users.data.forEach((user) => {
                const userDate = new Date(user.created_at);
                if (userDate >= sixMonthsAgo) {
                    const monthIndex = userDate.getMonth();
                    const currentMonth = now.getMonth();
                    const monthDiff = currentMonth - monthIndex;
                    if (monthDiff >= 0 && monthDiff < 6) {
                        userGrowthData[5 - monthDiff]++;
                    }
                }
            });
        }
        // Calculate course categories based on course category keywords
        if (courses?.data) {
            courses.data.forEach((course) => {
                const category = course.category.toLowerCase();
                if (category.includes('programming') || category.includes('development') || category.includes('tech')) {
                    courseCategoriesData[0]++; // Technology
                }
                else if (category.includes('marketing') || category.includes('social') || category.includes('content')) {
                    courseCategoriesData[1]++; // Marketing
                }
                else if (category.includes('design') || category.includes('ui') || category.includes('ux') || category.includes('creative')) {
                    courseCategoriesData[2]++; // Design
                }
                else if (category.includes('sales') || category.includes('business') || category.includes('account')) {
                    courseCategoriesData[3]++; // Sales
                }
                else {
                    courseCategoriesData[4]++; // Other
                }
            });
        }
        return {
            userGrowth: {
                data: userGrowthData,
                labels: ['6 months ago', '5 months ago', '4 months ago', '3 months ago', '2 months ago', 'Last month']
            },
            jobCategories: {
                data: courseCategoriesData,
                labels: courseCategoriesLabels
            }
        };
    };
    const chartData = generateChartData();
    const confirmDelete = () => {
        if (!selectedItem)
            return;
        // Get the correct ID (MongoDB _id or Eloquent id)
        const itemId = selectedItem._id || selectedItem.id;
        switch (deleteType) {
            case 'user':
                deleteUserMutation.mutate(itemId);
                break;
            case 'course':
                deleteCourseMutation.mutate(itemId);
                break;
            case 'message':
                deleteMessageMutation.mutate(itemId);
                break;
            case 'favorite':
                deleteFavoriteMutation.mutate(itemId);
                break;
        }
    };
    const getDeleteModalTitle = () => {
        switch (deleteType) {
            case 'user':
                return `Delete User: ${selectedItem?.name}`;
            case 'course':
                return `Delete Course: ${selectedItem?.title}`;
            case 'message':
                return 'Delete Message';
            case 'favorite':
                return 'Delete Favorite';
            default:
                return 'Delete Item';
        }
    };
    const getDeleteModalMessage = () => {
        switch (deleteType) {
            case 'user':
                return `Are you sure you want to delete the user "${selectedItem?.name}"? This action cannot be undone.`;
            case 'course':
                return `Are you sure you want to delete the course "${selectedItem?.title}"? This action cannot be undone.`;
            case 'message':
                return 'Are you sure you want to delete this message? This action cannot be undone.';
            case 'favorite':
                return 'Are you sure you want to delete this favorite? This action cannot be undone.';
            default:
                return 'Are you sure you want to delete this item? This action cannot be undone.';
        }
    };
    return (_jsxs("div", { className: "min-h-screen bg-gray-50 dark:bg-gray-900 py-8", children: [_jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsx("div", { className: "mb-8", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("h1", { className: "text-3xl font-bold text-gray-900 dark:text-white mb-2", children: "Admin Dashboard" }), _jsx("p", { className: "text-gray-600 dark:text-gray-300", children: "Manage your job finding platform" })] }), _jsxs(Link, { to: "/admin/profile", className: "btn-primary flex items-center space-x-2", children: [_jsx(UserIcon, { className: "w-4 h-4" }), _jsx("span", { children: "Profile" })] })] }) }), _jsx("div", { className: "mb-8", children: _jsx("nav", { className: "flex space-x-8 border-b border-gray-200 dark:border-gray-700", children: tabs.map((tab) => {
                                const Icon = tab.icon;
                                return (_jsxs("button", { onClick: () => setActiveTab(tab.id), className: `
                    flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm
                    ${activeTab === tab.id
                                        ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                                        : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}
                  `, children: [_jsx(Icon, { className: "w-4 h-4" }), _jsx("span", { children: tab.name })] }, tab.id));
                            }) }) }), _jsx("div", { className: "mb-6", children: _jsxs("div", { className: "relative", children: [_jsx("div", { className: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none", children: _jsx(Search, { className: "h-5 w-5 text-gray-400" }) }), _jsx("input", { type: "text", placeholder: "Search...", value: searchTerm, onChange: (e) => setSearchTerm(e.target.value), className: "input-field pl-10 w-full max-w-md" })] }) }), _jsxs("div", { className: "space-y-6", children: [activeTab === 'overview' && (_jsxs("div", { children: [_jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8", children: realStats.map((stat, index) => {
                                            const Icon = stat.icon;
                                            return (_jsx("div", { className: "card", children: _jsxs("div", { className: "flex items-center", children: [_jsx("div", { className: `${stat.color} p-3 rounded-lg`, children: _jsx(Icon, { className: "w-6 h-6 text-white" }) }), _jsxs("div", { className: "ml-4", children: [_jsx("p", { className: "text-sm font-medium text-gray-600 dark:text-gray-400", children: stat.title }), _jsx("p", { className: "text-2xl font-bold text-gray-900 dark:text-white", children: stat.value }), _jsxs("p", { className: `text-xs ${stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`, children: [stat.change, " from last month"] })] })] }) }, `stat-${stat.title}-${index}`));
                                        }) }), _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8", children: [_jsx(SimpleChart, { data: chartData.userGrowth.data, labels: chartData.userGrowth.labels, title: "User Growth", type: "bar", color: "#3B82F6" }), _jsx(SimpleChart, { data: chartData.jobCategories.data, labels: chartData.jobCategories.labels, title: "Job Categories", type: "pie" })] }), _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [_jsxs("div", { className: "card", children: [_jsxs("h3", { className: "text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center", children: [_jsx(Activity, { className: "w-5 h-5 mr-2" }), "Recent Users"] }), _jsx("div", { className: "space-y-3", children: users?.data?.slice(0, 5).map((user, index) => (_jsxs("div", { className: "flex items-center space-x-3", children: [_jsx("div", { className: "w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center", children: _jsx(Users, { className: "w-4 h-4 text-gray-400" }) }), _jsxs("div", { className: "flex-1", children: [_jsx("p", { className: "text-sm font-medium text-gray-900 dark:text-white", children: user.name }), _jsx("p", { className: "text-xs text-gray-500 dark:text-gray-400", children: user.email })] }), _jsx("span", { className: "text-xs text-gray-500 dark:text-gray-400", children: new Date(user.created_at).toLocaleDateString() })] }, user._id || user.id || `user-${index}`))) })] }), _jsxs("div", { className: "card", children: [_jsxs("h3", { className: "text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center", children: [_jsx(Activity, { className: "w-5 h-5 mr-2" }), "Recent Courses"] }), _jsx("div", { className: "space-y-3", children: courses?.data?.slice(0, 5).map((course, index) => (_jsxs("div", { className: "flex items-center space-x-3", children: [_jsx("div", { className: "w-8 h-8 bg-green-200 dark:bg-green-700 rounded-lg flex items-center justify-center", children: _jsx(BookOpen, { className: "w-4 h-4 text-green-600 dark:text-green-400" }) }), _jsxs("div", { className: "flex-1", children: [_jsx("p", { className: "text-sm font-medium text-gray-900 dark:text-white", children: course.title }), _jsxs("p", { className: "text-xs text-gray-500 dark:text-gray-400", children: [course.category, " \u2022 $", course.price?.toLocaleString()] })] }), _jsx("span", { className: "text-xs text-gray-500 dark:text-gray-400", children: new Date(course.createdAt).toLocaleDateString() })] }, course._id || course.id || `course-${index}`))) })] })] })] })), activeTab === 'users' && (_jsxs("div", { className: "card", children: [_jsxs("div", { className: "flex items-center justify-between mb-6", children: [_jsxs("h3", { className: "text-lg font-semibold text-gray-900 dark:text-white", children: ["All Users (", filteredUsers.length, ")"] }), _jsxs("button", { className: "btn-primary flex items-center space-x-2", children: [_jsx(Download, { className: "w-4 h-4" }), _jsx("span", { children: "Export" })] })] }), usersLoading ? (_jsx("div", { className: "text-center py-8", children: _jsx("div", { className: "animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto" }) })) : (_jsx("div", { className: "overflow-x-auto", children: _jsxs("table", { className: "min-w-full divide-y divide-gray-200 dark:divide-gray-700", children: [_jsx("thead", { className: "bg-gray-50 dark:bg-gray-800", children: _jsxs("tr", { children: [_jsx("th", { className: "px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider", children: "User" }), _jsx("th", { className: "px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider", children: "Role" }), _jsx("th", { className: "px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider", children: "Joined" }), _jsx("th", { className: "px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider", children: "Status" }), _jsx("th", { className: "px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider", children: "Actions" })] }) }), _jsx("tbody", { className: "bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700", children: filteredUsers.map((user, index) => (_jsxs("tr", { children: [_jsx("td", { className: "px-6 py-4 whitespace-nowrap", children: _jsxs("div", { className: "flex items-center", children: [_jsx("div", { className: "w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center", children: _jsx(Users, { className: "w-5 h-5 text-gray-400" }) }), _jsxs("div", { className: "ml-4", children: [_jsx("div", { className: "text-sm font-medium text-gray-900 dark:text-white", children: user.name }), _jsx("div", { className: "text-sm text-gray-500 dark:text-gray-400", children: user.email })] })] }) }), _jsx("td", { className: "px-6 py-4 whitespace-nowrap", children: _jsx("span", { className: `inline-flex px-2 py-1 text-xs font-semibold rounded-full ${user.role === 'admin' ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400' :
                                                                        user.role === 'instructor' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400' :
                                                                            'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'}`, children: user.role.replace('_', ' ') }) }), _jsx("td", { className: "px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400", children: new Date(user.created_at).toLocaleDateString() }), _jsx("td", { className: "px-6 py-4 whitespace-nowrap", children: _jsxs("span", { className: "inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400", children: [_jsx(UserCheck, { className: "w-3 h-3 mr-1" }), "Active"] }) }), _jsx("td", { className: "px-6 py-4 whitespace-nowrap text-right text-sm font-medium", children: _jsxs("div", { className: "flex items-center justify-end space-x-2", children: [_jsx("button", { onClick: () => handleViewEdit(user, 'user'), className: "text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300", title: "View User", children: _jsx(Eye, { className: "w-4 h-4" }) }), _jsx("button", { onClick: () => handleViewEdit(user, 'user'), className: "text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300", title: "Edit User", children: _jsx(Edit, { className: "w-4 h-4" }) }), _jsx("button", { onClick: () => handleDelete(user, 'user'), className: "text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300", title: "Delete User", children: _jsx(Trash2, { className: "w-4 h-4" }) })] }) })] }, user._id || user.id || `user-${index}`))) })] }) }))] })), activeTab === 'courses' && (_jsxs("div", { className: "card", children: [_jsxs("div", { className: "flex items-center justify-between mb-6", children: [_jsxs("h3", { className: "text-lg font-semibold text-gray-900 dark:text-white", children: ["All Courses (", filteredCourses.length, ")"] }), _jsxs("button", { className: "btn-primary flex items-center space-x-2", children: [_jsx(Plus, { className: "w-4 h-4" }), _jsx("span", { children: "Add Course" })] })] }), coursesLoading ? (_jsx("div", { className: "text-center py-8", children: _jsx("div", { className: "animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto" }) })) : (_jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: filteredCourses.map((course, index) => (_jsx("div", { className: "card hover:shadow-lg transition-shadow", children: _jsxs("div", { className: "flex items-start justify-between", children: [_jsxs("div", { className: "flex-1", children: [_jsx("h4", { className: "font-semibold text-gray-900 dark:text-white mb-2", children: course.title }), _jsxs("div", { className: "flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 mb-3", children: [_jsxs("span", { className: "flex items-center space-x-1", children: [_jsx(BookOpen, { className: "w-4 h-4" }), _jsx("span", { children: course.category })] }), _jsxs("span", { className: "flex items-center space-x-1", children: [_jsx(DollarSign, { className: "w-4 h-4" }), _jsxs("span", { children: ["$", course.price?.toLocaleString()] })] })] }), _jsx("p", { className: "text-sm text-gray-600 dark:text-gray-300 line-clamp-2", children: course.description })] }), _jsxs("div", { className: "flex items-center space-x-2 ml-4", children: [_jsx("button", { onClick: () => handleViewEdit(course, 'course'), className: "text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300", title: "View Course", children: _jsx(Eye, { className: "w-4 h-4" }) }), _jsx("button", { onClick: () => handleViewEdit(course, 'course'), className: "text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300", title: "Edit Course", children: _jsx(Edit, { className: "w-4 h-4" }) }), _jsx("button", { onClick: () => handleDelete(course, 'course'), className: "text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300", title: "Delete Course", children: _jsx(Trash2, { className: "w-4 h-4" }) })] })] }) }, course._id || course.id || `course-${index}`))) }))] })), activeTab === 'messages' && (_jsxs("div", { className: "card", children: [_jsxs("h3", { className: "text-lg font-semibold text-gray-900 dark:text-white mb-4", children: ["All Messages (", messages?.data?.length || 0, ")"] }), messagesLoading ? (_jsx("div", { className: "text-center py-8", children: _jsx("div", { className: "animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto" }) })) : (_jsx("div", { className: "space-y-4", children: messages?.data?.map((message, index) => (_jsx("div", { className: "border border-gray-200 dark:border-gray-700 rounded-lg p-4", children: _jsxs("div", { className: "flex items-start justify-between", children: [_jsxs("div", { className: "flex-1", children: [_jsxs("div", { className: "flex items-center space-x-2 mb-2", children: [_jsx("span", { className: "text-sm font-medium text-gray-900 dark:text-white", children: message.sender?.name || 'Unknown' }), _jsx("span", { className: "text-sm text-gray-500 dark:text-gray-400", children: "\u2192" }), _jsx("span", { className: "text-sm font-medium text-gray-900 dark:text-white", children: message.receiver?.name || 'Unknown' })] }), _jsx("p", { className: "text-sm text-gray-600 dark:text-gray-300", children: message.content }), _jsx("p", { className: "text-xs text-gray-500 dark:text-gray-400 mt-2", children: new Date(message.created_at).toLocaleString() })] }), _jsxs("div", { className: "flex items-center space-x-2 ml-4", children: [_jsx("button", { onClick: () => window.open(`/messages/${message._id}`, '_blank'), className: "text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300", title: "View Message", children: _jsx(Eye, { className: "w-4 h-4" }) }), _jsx("button", { onClick: () => handleDelete(message, 'message'), className: "text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300", title: "Delete Message", children: _jsx(Trash2, { className: "w-4 h-4" }) })] })] }) }, message._id || message.id || `message-${index}`))) }))] })), activeTab === 'favorites' && (_jsxs("div", { className: "card", children: [_jsxs("h3", { className: "text-lg font-semibold text-gray-900 dark:text-white mb-4", children: ["All Favorites (", favorites?.data?.length || 0, ")"] }), favoritesLoading ? (_jsx("div", { className: "text-center py-8", children: _jsx("div", { className: "animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto" }) })) : (_jsx("div", { className: "space-y-4", children: favorites?.data?.map((favorite, index) => (_jsx("div", { className: "border border-gray-200 dark:border-gray-700 rounded-lg p-4", children: _jsxs("div", { className: "flex items-start justify-between", children: [_jsxs("div", { className: "flex-1", children: [_jsx("h4", { className: "font-semibold text-gray-900 dark:text-white mb-2", children: favorite.course?.title || 'Unknown Course' }), _jsxs("p", { className: "text-sm text-gray-600 dark:text-gray-300 mb-2", children: ["Saved by: ", favorite.user?.name || favorite.user_id] }), _jsx("p", { className: "text-xs text-gray-500 dark:text-gray-400", children: new Date(favorite.created_at).toLocaleString() })] }), _jsxs("div", { className: "flex items-center space-x-2 ml-4", children: [_jsx("button", { onClick: () => window.open(`/courses/${favorite.course_id}`, '_blank'), className: "text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300", title: "View Course", children: _jsx(Eye, { className: "w-4 h-4" }) }), _jsx("button", { onClick: () => handleDelete(favorite, 'favorite'), className: "text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300", title: "Delete Favorite", children: _jsx(Trash2, { className: "w-4 h-4" }) })] })] }) }, favorite._id || favorite.id || `favorite-${index}`))) }))] }))] })] }), showDeleteModal && (_jsx("div", { className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4", children: _jsxs("div", { className: "bg-white dark:bg-gray-800 rounded-lg max-w-md w-full p-6", children: [_jsx("h3", { className: "text-lg font-semibold text-gray-900 dark:text-white mb-4", children: getDeleteModalTitle() }), _jsx("p", { className: "text-gray-600 dark:text-gray-400 mb-6", children: getDeleteModalMessage() }), _jsxs("div", { className: "flex space-x-3", children: [_jsx("button", { onClick: () => setShowDeleteModal(false), className: "btn-outline flex-1", children: "Cancel" }), _jsx("button", { onClick: confirmDelete, disabled: deleteUserMutation.isPending || deleteCourseMutation.isPending || deleteMessageMutation.isPending || deleteFavoriteMutation.isPending, className: "btn-primary flex-1 bg-red-600 hover:bg-red-700", children: deleteUserMutation.isPending || deleteCourseMutation.isPending || deleteMessageMutation.isPending || deleteFavoriteMutation.isPending ? 'Deleting...' : 'Delete' })] })] }) })), _jsx(ViewEditModal, { isOpen: showViewEditModal, onClose: () => setShowViewEditModal(false), type: viewEditType, data: viewEditData, onSave: handleSaveItem, isLoading: updateUserMutation.isPending || updateCourseMutation.isPending })] }));
};
export default AdminDashboard;

import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useThemeStore } from '@/stores/themeStore';
import { useAuthStore } from '@/stores/authStore';
// Components
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
// Pages
import Home from '@/pages/Home';
import Courses from '@/pages/Courses';
import CourseDetail from '@/pages/CourseDetail';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import Profile from '@/pages/Profile';
import CreateCourse from '@/pages/CreateCourse';
import MyCourses from '@/pages/MyCourses';
import Messages from '@/pages/Messages';
import Enrollments from '@/pages/Enrollments';
import AdminDashboard from '@/pages/AdminDashboard';
import AdminProfile from '@/pages/AdminProfile';
import LearningPaths from '@/pages/LearningPaths';
import LearningPathDetail from '@/pages/LearningPathDetail';
import Earnings from '@/pages/Earnings';
import Community from '@/pages/Community';
import LiveSessions from '@/pages/LiveSessions';
import RoleProtectedRoute from '@/components/RoleProtectedRoute';
import ProtectedRoute from '@/components/ProtectedRoute';
// Create a client
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: 1,
            refetchOnWindowFocus: false,
        },
    },
});
function App() {
    const { isDark, setTheme } = useThemeStore();
    const { isAuthenticated, getProfile, initializeAuth, isInitialized } = useAuthStore();
    // Apply theme to document
    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
        }
        else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDark]);
    // Initialize theme from localStorage
    useEffect(() => {
        const savedTheme = localStorage.getItem('theme-storage');
        if (savedTheme) {
            try {
                const parsed = JSON.parse(savedTheme);
                setTheme(parsed.state?.isDark || false);
            }
            catch (error) {
                console.error('Error parsing theme from localStorage:', error);
            }
        }
    }, [setTheme]);
    // Initialize authentication state on app startup
    useEffect(() => {
        initializeAuth();
    }, [initializeAuth]);
    // Validate token and fetch profile when authentication is initialized
    useEffect(() => {
        if (isInitialized) {
            const token = localStorage.getItem('auth_token');
            if (token && !isAuthenticated) {
                // Try to validate the token by fetching profile
                getProfile().catch((error) => {
                    console.error('Token validation failed:', error);
                    // If token is invalid, clear it
                    localStorage.removeItem('auth_token');
                    localStorage.removeItem('user');
                });
            }
        }
    }, [isInitialized, isAuthenticated, getProfile]);
    return (_jsx(QueryClientProvider, { client: queryClient, children: _jsx(Router, { children: _jsxs("div", { className: "min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200", children: [_jsx(Navbar, {}), _jsx("main", { className: "flex-1", children: _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(Home, {}) }), _jsx(Route, { path: "/courses", element: _jsx(Courses, {}) }), _jsx(Route, { path: "/courses/:id", element: _jsx(CourseDetail, {}) }), _jsx(Route, { path: "/login", element: _jsx(Login, {}) }), _jsx(Route, { path: "/register", element: _jsx(Register, {}) }), _jsx(Route, { path: "/profile", element: _jsx(ProtectedRoute, { children: _jsx(Profile, {}) }) }), _jsx(Route, { path: "/create-course", element: _jsx(RoleProtectedRoute, { allowedRoles: ['instructor'], children: _jsx(CreateCourse, {}) }) }), _jsx(Route, { path: "/my-courses", element: _jsx(ProtectedRoute, { children: _jsx(MyCourses, {}) }) }), _jsx(Route, { path: "/messages", element: _jsx(ProtectedRoute, { children: _jsx(Messages, {}) }) }), _jsx(Route, { path: "/enrollments", element: _jsx(RoleProtectedRoute, { allowedRoles: ['student'], children: _jsx(Enrollments, {}) }) }), _jsx(Route, { path: "/admin", element: _jsx(RoleProtectedRoute, { allowedRoles: ['admin'], children: _jsx(AdminDashboard, {}) }) }), _jsx(Route, { path: "/admin/profile", element: _jsx(RoleProtectedRoute, { allowedRoles: ['admin'], children: _jsx(AdminProfile, {}) }) }), _jsx(Route, { path: "/learning-paths", element: _jsx(LearningPaths, {}) }), _jsx(Route, { path: "/learning-paths/:id", element: _jsx(LearningPathDetail, {}) }), _jsx(Route, { path: "/earnings", element: _jsx(RoleProtectedRoute, { allowedRoles: ['instructor'], children: _jsx(Earnings, {}) }) }), _jsx(Route, { path: "/community", element: _jsx(Community, {}) }), _jsx(Route, { path: "/live-sessions", element: _jsx(LiveSessions, {}) })] }) }), _jsx(Footer, {})] }) }) }));
}
export default App;

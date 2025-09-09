import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useThemeStore } from '@/stores/themeStore';
import { useAuthStore } from '@/stores/authStore';
import { autoFixAuthState } from '@/utils/authReset';

// Components
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AuthDebugPanel from '@/components/AuthDebugPanel';

// Pages
import Home from '@/pages/Home';
import Courses from '@/pages/Courses';
import CourseDetail from '@/pages/CourseDetail';
import CourseContentPage from '@/pages/CourseContentPage';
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
import Favorites from '@/pages/Favorites';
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
  const { isAuthenticated, getProfile, initializeAuth, isInitialized, logout } = useAuthStore();

  // Apply theme to document
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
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
      } catch (error) {
        console.error('Error parsing theme from localStorage:', error);
      }
    }
  }, [setTheme]);

  // Initialize authentication state on app startup
  useEffect(() => {
    // First, check and fix any corrupted auth state
    autoFixAuthState();
    
    // Then initialize auth
    initializeAuth();
  }, [initializeAuth]);

  // Validate token and fetch profile when authentication is initialized
  useEffect(() => {
    if (isInitialized && isAuthenticated) {
      const token = localStorage.getItem('auth_token');
      if (token) {
        // Only try to validate the token if we think we're authenticated
        getProfile().catch((error) => {
          console.error('Token validation failed:', error);
          // If token is invalid, logout to clear everything
          logout();
        });
      }
    }
  }, [isInitialized, isAuthenticated, getProfile, logout]);

  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
          {/* Debug Panel - Remove in production */}
          {process.env.NODE_ENV === 'development' && (
            <div className="bg-yellow-100 border-b border-yellow-300 p-2 text-xs">
              <strong>Debug:</strong> Auth: {isAuthenticated ? '✅' : '❌'} | 
              Init: {isInitialized ? '✅' : '❌'} | 
              Token: {localStorage.getItem('auth_token') ? '✅' : '❌'} | 
              User: {localStorage.getItem('user') ? '✅' : '❌'}
            </div>
          )}
          <Navbar />
          {/* Debug Panel - Remove in production */}
          {process.env.NODE_ENV === 'development' && <AuthDebugPanel />}
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/courses/:courseId/content" element={<CourseContentPage />} />
              <Route path="/courses/:id" element={<CourseDetail />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              {/* Protected Routes */}
              <Route path="/profile" element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } />
              <Route path="/create-course" element={
                <RoleProtectedRoute allowedRoles={['instructor']}>
                  <CreateCourse />
                </RoleProtectedRoute>
              } />
              <Route path="/my-courses" element={
                <ProtectedRoute>
                  <MyCourses />
                </ProtectedRoute>
              } />
              <Route path="/messages" element={
                <ProtectedRoute>
                  <Messages />
                </ProtectedRoute>
              } />
              <Route path="/enrollments" element={
                <RoleProtectedRoute allowedRoles={['student']} fallbackPath="/my-courses">
                  <Enrollments />
                </RoleProtectedRoute>
              } />
              <Route path="/admin" element={
                <RoleProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </RoleProtectedRoute>
              } />
              <Route path="/admin/profile" element={
                <RoleProtectedRoute allowedRoles={['admin']}>
                  <AdminProfile />
                </RoleProtectedRoute>
              } />
              
                               {/* Additional Learning Platform Routes */}
              <Route path="/learning-paths" element={<LearningPaths />} />
              <Route path="/learning-paths/:id" element={<LearningPathDetail />} />
              <Route path="/earnings" element={
                <RoleProtectedRoute allowedRoles={['instructor']}>
                  <Earnings />
                </RoleProtectedRoute>
              } />
              <Route path="/community" element={<Community />} />
              <Route path="/live-sessions" element={<LiveSessions />} />
              <Route path="/favorites" element={
                <ProtectedRoute>
                  <Favorites />
                </ProtectedRoute>
              } />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;


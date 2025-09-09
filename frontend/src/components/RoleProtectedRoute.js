import { jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
const RoleProtectedRoute = ({ children, allowedRoles, fallbackPath = '/' }) => {
    const { isAuthenticated, isInitialized, user } = useAuthStore();
    console.log('🛡️ RoleProtectedRoute - isAuthenticated:', isAuthenticated, 'isInitialized:', isInitialized, 'user role:', user?.role);
    if (!isInitialized) {
        console.log('⏳ Waiting for auth initialization...');
        return _jsx("div", { children: "Loading..." });
    }
    if (!isAuthenticated) {
        console.log('🚫 Not authenticated, redirecting to login');
        return _jsx(Navigate, { to: "/login", replace: true });
    }
    if (!user || !allowedRoles.includes(user.role)) {
        console.log('🚫 Role not allowed, redirecting to fallback');
        return _jsx(Navigate, { to: fallbackPath, replace: true });
    }
    console.log('✅ Role access granted');
    return _jsx(_Fragment, { children: children });
};
export default RoleProtectedRoute;

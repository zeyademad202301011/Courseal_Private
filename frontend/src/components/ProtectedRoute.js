import { jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
const ProtectedRoute = ({ children }) => {
    const { isAuthenticated, isInitialized } = useAuthStore();
    console.log('🛡️ ProtectedRoute - isAuthenticated:', isAuthenticated, 'isInitialized:', isInitialized);
    if (!isInitialized) {
        console.log('⏳ Waiting for auth initialization...');
        return _jsx("div", { children: "Loading..." });
    }
    if (!isAuthenticated) {
        console.log('🚫 Not authenticated, redirecting to login');
        return _jsx(Navigate, { to: "/login", replace: true });
    }
    console.log('✅ Authenticated, rendering protected content');
    return _jsx(_Fragment, { children: children });
};
export default ProtectedRoute;

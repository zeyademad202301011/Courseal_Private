import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { User, Edit3, Save, X, Camera, Shield } from 'lucide-react';
import { validateEmail } from '@/utils';
const AdminProfile = () => {
    const { user, updateProfile, uploadProfilePhoto, isLoading } = useAuthStore();
    const [isEditing, setIsEditing] = useState(false);
    const [errors, setErrors] = useState({});
    // Basic info only
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        companyRole: user?.companyRole || 'developer', // New field for company role
    });
    const companyRoles = [
        { value: 'developer', label: 'Developer' },
        { value: 'manager', label: 'Manager' },
        { value: 'data_analyst', label: 'Data Analyst' },
        { value: 'call_center', label: 'Call Center' },
        { value: 'hr', label: 'HR Specialist' },
        { value: 'marketing', label: 'Marketing Specialist' },
        { value: 'sales', label: 'Sales Representative' },
        { value: 'designer', label: 'Designer' },
        { value: 'qa', label: 'QA Engineer' },
        { value: 'devops', label: 'DevOps Engineer' },
        { value: 'product_manager', label: 'Product Manager' },
        { value: 'business_analyst', label: 'Business Analyst' },
    ];
    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                email: user.email || '',
                companyRole: user.companyRole || 'developer',
            });
        }
    }, [user]);
    const validateForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }
        else if (formData.name.trim().length < 2) {
            newErrors.name = 'Name must be at least 2 characters';
        }
        if (!formData.email) {
            newErrors.email = 'Email is required';
        }
        else if (!validateEmail(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm())
            return;
        try {
            const updateData = {
                name: formData.name.trim(),
                email: formData.email.trim(),
                companyRole: formData.companyRole,
            };
            await updateProfile(updateData);
            setIsEditing(false);
        }
        catch (error) {
            console.error('Failed to update profile:', error);
        }
    };
    const handlePhotoUpload = async (e) => {
        const file = e.target.files?.[0];
        if (file) {
            try {
                await uploadProfilePhoto(file);
            }
            catch (error) {
                console.error('Failed to upload photo:', error);
            }
        }
    };
    const handleCancel = () => {
        setFormData({
            name: user?.name || '',
            email: user?.email || '',
            companyRole: user?.companyRole || 'developer',
        });
        setErrors({});
        setIsEditing(false);
    };
    return (_jsx("div", { className: "min-h-screen bg-gray-50 dark:bg-gray-900 py-12", children: _jsxs("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "mb-8", children: [_jsx("h1", { className: "text-3xl font-bold text-gray-900 dark:text-white mb-2", children: "Admin Profile" }), _jsx("p", { className: "text-gray-600 dark:text-gray-300", children: "Manage your administrative account" })] }), _jsxs("div", { className: "bg-white dark:bg-gray-800 rounded-lg shadow", children: [_jsx("div", { className: "p-6 border-b border-gray-200 dark:border-gray-700", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { className: "flex items-center space-x-4", children: [_jsxs("div", { className: "relative", children: [_jsx("div", { className: "w-20 h-20 rounded-full bg-primary-100 dark:bg-primary-900/20 flex items-center justify-center", children: user?.profilePhoto ? (_jsx("img", { src: user.profilePhoto, alt: user.name, className: "w-20 h-20 rounded-full object-cover" })) : (_jsx(User, { className: "w-10 h-10 text-primary-600 dark:text-primary-400" })) }), isEditing && (_jsxs("label", { className: "absolute bottom-0 right-0 bg-white dark:bg-gray-700 rounded-full p-1 cursor-pointer shadow-lg", children: [_jsx(Camera, { className: "w-4 h-4 text-gray-600 dark:text-gray-400" }), _jsx("input", { type: "file", accept: "image/*", onChange: handlePhotoUpload, className: "hidden" })] }))] }), _jsxs("div", { children: [_jsx("h2", { className: "text-xl font-semibold text-gray-900 dark:text-white", children: user?.name || 'Admin User' }), _jsxs("p", { className: "text-gray-600 dark:text-gray-400 flex items-center", children: [_jsx(Shield, { className: "w-4 h-4 mr-1" }), "System Administrator"] })] })] }), _jsx("div", { className: "flex items-center space-x-3", children: isEditing ? (_jsxs(_Fragment, { children: [_jsxs("button", { onClick: handleCancel, className: "btn-outline flex items-center space-x-2", children: [_jsx(X, { className: "w-4 h-4" }), _jsx("span", { children: "Cancel" })] }), _jsxs("button", { onClick: handleSubmit, disabled: isLoading, className: "btn-primary flex items-center space-x-2", children: [_jsx(Save, { className: "w-4 h-4" }), _jsx("span", { children: isLoading ? 'Saving...' : 'Save Changes' })] })] })) : (_jsxs("button", { onClick: () => setIsEditing(true), className: "btn-primary flex items-center space-x-2", children: [_jsx(Edit3, { className: "w-4 h-4" }), _jsx("span", { children: "Edit Profile" })] })) })] }) }), _jsx("div", { className: "p-6", children: _jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [_jsxs("div", { children: [_jsx("h3", { className: "text-lg font-semibold text-gray-900 dark:text-white mb-4", children: "Basic Information" }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [_jsxs("div", { children: [_jsx("label", { htmlFor: "name", className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2", children: "Full Name *" }), _jsx("input", { type: "text", id: "name", value: formData.name, onChange: (e) => {
                                                                    setFormData(prev => ({ ...prev, name: e.target.value }));
                                                                    if (errors.name)
                                                                        setErrors(prev => ({ ...prev, name: '' }));
                                                                }, disabled: !isEditing, className: `input-field ${!isEditing ? 'bg-gray-50 dark:bg-gray-700' : ''}` }), errors.name && (_jsx("p", { className: "mt-1 text-sm text-red-600 dark:text-red-400", children: errors.name }))] }), _jsxs("div", { children: [_jsx("label", { htmlFor: "email", className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2", children: "Email Address *" }), _jsx("input", { type: "email", id: "email", value: formData.email, onChange: (e) => {
                                                                    setFormData(prev => ({ ...prev, email: e.target.value }));
                                                                    if (errors.email)
                                                                        setErrors(prev => ({ ...prev, email: '' }));
                                                                }, disabled: !isEditing, className: `input-field ${!isEditing ? 'bg-gray-50 dark:bg-gray-700' : ''}` }), errors.email && (_jsx("p", { className: "mt-1 text-sm text-red-600 dark:text-red-400", children: errors.email }))] })] })] }), _jsxs("div", { children: [_jsx("h3", { className: "text-lg font-semibold text-gray-900 dark:text-white mb-4", children: "Company Role" }), _jsxs("div", { children: [_jsx("label", { htmlFor: "companyRole", className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2", children: "Your Role in Company *" }), _jsx("select", { id: "companyRole", value: formData.companyRole, onChange: (e) => setFormData(prev => ({ ...prev, companyRole: e.target.value })), disabled: !isEditing, className: `input-field ${!isEditing ? 'bg-gray-50 dark:bg-gray-700' : ''}`, children: companyRoles.map((role) => (_jsx("option", { value: role.value, children: role.label }, role.value))) }), _jsx("p", { className: "mt-1 text-sm text-gray-500 dark:text-gray-400", children: "Select your primary role within the company" })] })] }), _jsxs("div", { children: [_jsx("h3", { className: "text-lg font-semibold text-gray-900 dark:text-white mb-4", children: "Account Information" }), _jsxs("div", { className: "bg-gray-50 dark:bg-gray-700 rounded-lg p-4 space-y-3", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsx("span", { className: "text-sm font-medium text-gray-700 dark:text-gray-300", children: "Account Type:" }), _jsx("span", { className: "text-sm text-gray-900 dark:text-white font-semibold", children: "Administrator" })] }), _jsxs("div", { className: "flex items-center justify-between", children: [_jsx("span", { className: "text-sm font-medium text-gray-700 dark:text-gray-300", children: "Member Since:" }), _jsx("span", { className: "text-sm text-gray-900 dark:text-white", children: user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A' })] }), _jsxs("div", { className: "flex items-center justify-between", children: [_jsx("span", { className: "text-sm font-medium text-gray-700 dark:text-gray-300", children: "Last Updated:" }), _jsx("span", { className: "text-sm text-gray-900 dark:text-white", children: user?.updated_at ? new Date(user.updated_at).toLocaleDateString() : 'N/A' })] })] })] })] }) })] })] }) }));
};
export default AdminProfile;

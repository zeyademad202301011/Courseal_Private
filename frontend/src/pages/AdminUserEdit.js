import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Save, User, Mail, Phone, MapPin, Globe, Github, Linkedin } from 'lucide-react';
import { apiClient } from '@/lib/api';
const AdminUserEdit = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        title: '',
        phone: '',
        location: '',
        bio: '',
        linkedin: '',
        github: '',
        website: '',
        role: 'student'
    });
    const { data: userResponse, isLoading } = useQuery({
        queryKey: ['admin-user', id],
        queryFn: () => apiClient.getAdminUser(id),
        enabled: !!id,
    });
    const updateUserMutation = useMutation({
        mutationFn: (data) => apiClient.updateAdminUser(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-users'] });
            queryClient.invalidateQueries({ queryKey: ['admin-user', id] });
            navigate('/admin');
        },
    });
    useEffect(() => {
        if (userResponse?.data) {
            const user = userResponse.data;
            setFormData({
                name: user.name || '',
                email: user.email || '',
                title: user.title || '',
                phone: user.phone || '',
                location: user.location || '',
                bio: user.bio || '',
                linkedin: user.linkedin || '',
                github: user.github || '',
                website: user.website || '',
                role: user.role || 'student'
            });
        }
    }, [userResponse]);
    const handleSubmit = async (e) => {
        e.preventDefault();
        await updateUserMutation.mutateAsync(formData);
    };
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };
    if (isLoading) {
        return (_jsx("div", { className: "min-h-screen bg-gray-50 dark:bg-gray-900 py-8", children: _jsx("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8", children: _jsxs("div", { className: "text-center", children: [_jsx("div", { className: "animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto" }), _jsx("p", { className: "mt-4 text-gray-600 dark:text-gray-400", children: "Loading user..." })] }) }) }));
    }
    return (_jsx("div", { className: "min-h-screen bg-gray-50 dark:bg-gray-900 py-8", children: _jsxs("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "mb-8", children: [_jsx("div", { className: "flex items-center space-x-4 mb-4", children: _jsxs("button", { onClick: () => navigate('/admin'), className: "flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white", children: [_jsx(ArrowLeft, { className: "w-5 h-5" }), _jsx("span", { children: "Back to Admin" })] }) }), _jsxs("h1", { className: "text-3xl font-bold text-gray-900 dark:text-white mb-2", children: ["Edit User: ", userResponse?.data?.name] }), _jsx("p", { className: "text-gray-600 dark:text-gray-300", children: "Update user information and settings" })] }), _jsx("div", { className: "card", children: _jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [_jsxs("div", { children: [_jsx("h3", { className: "text-lg font-semibold text-gray-900 dark:text-white mb-4", children: "Basic Information" }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2", children: "Name *" }), _jsxs("div", { className: "relative", children: [_jsx(User, { className: "absolute left-3 top-3 w-5 h-5 text-gray-400" }), _jsx("input", { type: "text", name: "name", value: formData.name, onChange: handleChange, required: true, className: "input-field pl-10 w-full", placeholder: "Full name" })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2", children: "Email *" }), _jsxs("div", { className: "relative", children: [_jsx(Mail, { className: "absolute left-3 top-3 w-5 h-5 text-gray-400" }), _jsx("input", { type: "email", name: "email", value: formData.email, onChange: handleChange, required: true, className: "input-field pl-10 w-full", placeholder: "Email address" })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2", children: "Job Title" }), _jsx("input", { type: "text", name: "title", value: formData.title, onChange: handleChange, className: "input-field w-full", placeholder: "Job title or position" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2", children: "Phone" }), _jsxs("div", { className: "relative", children: [_jsx(Phone, { className: "absolute left-3 top-3 w-5 h-5 text-gray-400" }), _jsx("input", { type: "tel", name: "phone", value: formData.phone, onChange: handleChange, className: "input-field pl-10 w-full", placeholder: "Phone number" })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2", children: "Location" }), _jsxs("div", { className: "relative", children: [_jsx(MapPin, { className: "absolute left-3 top-3 w-5 h-5 text-gray-400" }), _jsx("input", { type: "text", name: "location", value: formData.location, onChange: handleChange, className: "input-field pl-10 w-full", placeholder: "City, Country" })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2", children: "Role *" }), _jsxs("select", { name: "role", value: formData.role, onChange: handleChange, required: true, className: "input-field w-full", children: [_jsx("option", { value: "student", children: "Student" }), _jsx("option", { value: "instructor", children: "Instructor" }), _jsx("option", { value: "institution", children: "Institution" }), _jsx("option", { value: "admin", children: "Admin" })] })] })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2", children: "Bio" }), _jsx("textarea", { name: "bio", value: formData.bio, onChange: handleChange, rows: 4, className: "input-field w-full", placeholder: "Tell us about yourself..." })] }), _jsxs("div", { children: [_jsx("h3", { className: "text-lg font-semibold text-gray-900 dark:text-white mb-4", children: "Social Links" }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2", children: "LinkedIn" }), _jsxs("div", { className: "relative", children: [_jsx(Linkedin, { className: "absolute left-3 top-3 w-5 h-5 text-gray-400" }), _jsx("input", { type: "url", name: "linkedin", value: formData.linkedin, onChange: handleChange, className: "input-field pl-10 w-full", placeholder: "LinkedIn profile URL" })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2", children: "GitHub" }), _jsxs("div", { className: "relative", children: [_jsx(Github, { className: "absolute left-3 top-3 w-5 h-5 text-gray-400" }), _jsx("input", { type: "url", name: "github", value: formData.github, onChange: handleChange, className: "input-field pl-10 w-full", placeholder: "GitHub profile URL" })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2", children: "Website" }), _jsxs("div", { className: "relative", children: [_jsx(Globe, { className: "absolute left-3 top-3 w-5 h-5 text-gray-400" }), _jsx("input", { type: "url", name: "website", value: formData.website, onChange: handleChange, className: "input-field pl-10 w-full", placeholder: "Personal website URL" })] })] })] })] }), _jsxs("div", { className: "flex space-x-4 pt-6", children: [_jsxs("button", { type: "submit", disabled: updateUserMutation.isPending, className: "btn-primary flex items-center space-x-2", children: [_jsx(Save, { className: "w-4 h-4" }), _jsx("span", { children: updateUserMutation.isPending ? 'Saving...' : 'Save Changes' })] }), _jsx("button", { type: "button", onClick: () => navigate('/admin'), className: "btn-outline", children: "Cancel" })] })] }) })] }) }));
};
export default AdminUserEdit;

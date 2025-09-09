import { useState, useEffect } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { 
  User, Mail, Edit3, Save, X, Briefcase, Heart, MessageSquare, Plus, 
  Camera, MapPin, Calendar, Award, BookOpen, Globe, Phone, Linkedin,
  Github, ExternalLink, Trash2, Plus as PlusIcon, Settings, Bell, Shield,
  Star, TrendingUp, Users, Clock, CheckCircle, ArrowRight
} from 'lucide-react';
import { validateEmail } from '@/utils';
import { Link } from 'react-router-dom';
import { Skill, Experience, Education, Certificate, Project } from '@/types';

const Profile = () => {
  const { user, updateProfile, uploadProfilePhoto, isLoading } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  
  // Basic info
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    title: user?.title || '',
    phone: user?.phone || '',
    location: user?.location || '',
    bio: user?.bio || '',
    linkedin: user?.linkedin || '',
    github: user?.github || '',
    website: user?.website || '',
  });

  // Skills
  const [skills, setSkills] = useState<Skill[]>(user?.skills || []);
  const [showSkillsForm, setShowSkillsForm] = useState(false);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);

  // Experience
  const [experiences, setExperiences] = useState<Experience[]>(user?.experiences || []);
  const [showExperienceForm, setShowExperienceForm] = useState(false);
  const [editingExperience, setEditingExperience] = useState<Experience | null>(null);

  // Education
  const [education, setEducation] = useState<Education[]>(user?.education || []);
  const [showEducationForm, setShowEducationForm] = useState(false);
  const [editingEducation, setEditingEducation] = useState<Education | null>(null);

  // Certificates
  const [certificates, setCertificates] = useState<Certificate[]>(user?.certificates || []);
  const [showCertificateForm, setShowCertificateForm] = useState(false);
  const [editingCertificate, setEditingCertificate] = useState<Certificate | null>(null);

  // Projects
  const [projects, setProjects] = useState<Project[]>(user?.projects || []);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  // Profile photo
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Function to generate different colors for different items
  const getItemColor = (index: number) => {
    const colors = [
      'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800',
      'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800',
      'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800',
      'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800',
      'bg-pink-50 dark:bg-pink-900/20 border-pink-200 dark:border-pink-800',
      'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800',
    ];
    return colors[index % colors.length];
  };

  useEffect(() => {
    if (user) {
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
      });
      setSkills(user.skills || []);
      setExperiences(user.experiences || []);
      setEducation(user.education || []);
      setCertificates(user.certificates || []);
      setProjects(user.projects || []);
    }
  }, [user]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    try {
      await updateProfile(formData);
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to update profile:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file size (2MB max)
      if (file.size > 2 * 1024 * 1024) {
        alert('File size must be less than 2MB');
        return;
      }
      
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
      }
      
      try {
        console.log('📸 Uploading profile photo:', file.name);
        await uploadProfilePhoto(file);
        console.log('✅ Profile photo uploaded successfully');
        alert('Profile photo updated successfully!');
      } catch (error) {
        console.error('❌ Failed to upload photo:', error);
        alert('Failed to upload profile photo. Please try again.');
      }
    }
  };

  const getRoleDisplayName = (role: string) => {
    switch (role) {
      case 'student': return 'Student';
      case 'instructor': return 'Instructor';
      case 'institution': return 'Institution';
      case 'admin': return 'Administrator';
      default: return role;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'student': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'instructor': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      case 'institution': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300';
      case 'admin': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300';
    }
  };

  const quickActions = [
    {
      title: 'Browse Courses',
      description: 'Discover new courses to learn',
      icon: BookOpen,
      color: 'from-blue-500 to-blue-600',
      href: '/courses',
      showFor: ['student']
    },
    {
      title: 'Create New Course',
      description: 'Share your knowledge with others',
      icon: Plus,
      color: 'from-green-500 to-green-600',
      href: '/create-course',
      showFor: ['instructor']
    },
    {
      title: 'My Courses',
      description: 'View your enrolled courses',
      icon: Heart,
      color: 'from-purple-500 to-purple-600',
      href: '/my-courses',
      showFor: ['student', 'instructor']
    },
    {
      title: 'Messages',
      description: 'Connect with instructors and students',
      icon: MessageSquare,
      color: 'from-orange-500 to-orange-600',
      href: '/messages',
      showFor: ['student', 'instructor']
    }
  ];

  const stats = [
    {
      label: 'Courses Completed',
      value: '12',
      icon: CheckCircle,
      color: 'text-green-600 dark:text-green-400'
    },
    {
      label: 'Certificates Earned',
      value: '8',
      icon: Award,
      color: 'text-blue-600 dark:text-blue-400'
    },
    {
      label: 'Learning Hours',
      value: '156',
      icon: Clock,
      color: 'text-purple-600 dark:text-purple-400'
    },
    {
      label: 'Skills Mastered',
      value: '24',
      icon: TrendingUp,
      color: 'text-orange-600 dark:text-orange-400'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
                {/* Profile Photo */}
            <div className="relative">
              <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-full bg-white/20 backdrop-blur-sm border-4 border-white/30 overflow-hidden">
                    {user?.profilePhoto ? (
                      <img 
                        src={user.profilePhoto} 
                    alt={user.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                    <User className="w-16 h-16 lg:w-20 lg:h-20 text-white/70" />
                      </div>
                    )}
                  </div>
              <label className="absolute bottom-0 right-0 w-10 h-10 bg-white rounded-full flex items-center justify-center cursor-pointer shadow-lg hover:shadow-xl transition-shadow">
                <Camera className="w-5 h-5 text-gray-600" />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="hidden"
                      />
                    </label>
                </div>

            {/* Profile Info */}
            <div className="flex-1 text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-3 mb-4">
                <h1 className="text-3xl lg:text-4xl font-bold text-white">
                  {user?.name || 'Your Name'}
                </h1>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRoleColor(user?.role || '')}`}>
                  {getRoleDisplayName(user?.role || '')}
                </span>
              </div>
              
              <p className="text-xl text-blue-100 mb-4">
                {user?.title || 'Learning Enthusiast'}
              </p>
              
              <p className="text-blue-100 max-w-2xl">
                {user?.bio || 'Passionate about continuous learning and personal growth. Always excited to explore new skills and share knowledge with others.'}
              </p>

                {/* Social Links */}
              <div className="flex items-center justify-center lg:justify-start gap-4 mt-6">
                {user?.linkedin && (
                  <a href={user.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-colors">
                        <Linkedin className="w-5 h-5" />
                      </a>
                    )}
                {user?.github && (
                  <a href={user.github} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-colors">
                        <Github className="w-5 h-5" />
                      </a>
                    )}
                {user?.website && (
                  <a href={user.website} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-colors">
                    <Globe className="w-5 h-5" />
                  </a>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3">
                  <button
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-sm text-white rounded-xl hover:bg-white/30 transition-colors"
                  >
                    <Edit3 className="w-4 h-4" />
                {isEditing ? 'Cancel' : 'Edit Profile'}
                  </button>
              
              {isEditing && (
                      <button
                  onClick={handleSubmit}
                      disabled={isLoading}
                  className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors disabled:opacity-50"
                    >
                      <Save className="w-4 h-4" />
                  Save Changes
                    </button>
              )}
            </div>
          </div>
                </div>
                </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
                </div>
                <div className={`w-12 h-12 rounded-xl bg-gray-100 dark:bg-gray-700 flex items-center justify-center`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
                      </div>
                  </div>
          ))}
                    </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Actions */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Quick Actions</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {quickActions
                  .filter(action => action.showFor.includes(user?.role || ''))
                  .map((action, index) => (
                    <Link
                      key={index}
                      to={action.href}
                      className="group p-4 rounded-xl border-2 border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 transition-all duration-200 hover:shadow-md"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${action.color} flex items-center justify-center`}>
                          <action.icon className="w-6 h-6 text-white" />
                        </div>
                            <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {action.title}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {action.description}
                          </p>
                            </div>
                        <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                              </div>
                    </Link>
                      ))}
                    </div>
                      </div>

            {/* Recent Activity */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Recent Activity</h2>
                    <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
                  <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                  </div>
                            <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-white">Completed "Advanced JavaScript" course</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">2 hours ago</p>
                              </div>
                    </div>

                <div className="flex items-center gap-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                    <Award className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      </div>
                            <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-white">Earned "Web Development" certificate</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">1 day ago</p>
                              </div>
                    </div>

                <div className="flex items-center gap-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                  <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                      </div>
                            <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-white">Started "React Fundamentals" course</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">3 days ago</p>
                              </div>
                </div>
              </div>
                          </div>
            </div>

          {/* Sidebar */}
                  <div className="space-y-6">
            {/* Contact Information */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Contact Information</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600 dark:text-gray-400">{user?.email}</span>
                    </div>
                {user?.phone && (
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600 dark:text-gray-400">{user.phone}</span>
                                </div>
                )}
                {user?.location && (
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600 dark:text-gray-400">{user.location}</span>
                              </div>
                            )}
                          </div>
                    </div>

            {/* Account Settings */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Account Settings</h3>
              <div className="space-y-3">
                <button 
                  onClick={() => setIsEditing(true)}
                  className="w-full flex items-center gap-3 p-3 text-left text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <Settings className="w-4 h-4" />
                  <span>Edit Profile</span>
                </button>
                <button 
                  onClick={() => alert('Notifications settings coming soon!')}
                  className="w-full flex items-center gap-3 p-3 text-left text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <Bell className="w-4 h-4" />
                  <span>Notifications</span>
                </button>
                <button 
                  onClick={() => alert('Privacy settings coming soon!')}
                  className="w-full flex items-center gap-3 p-3 text-left text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <Shield className="w-4 h-4" />
                  <span>Privacy</span>
                </button>
              </div>
            </div>
          </div>
          </div>
        </div>
    </div>
  );
};

export default Profile;



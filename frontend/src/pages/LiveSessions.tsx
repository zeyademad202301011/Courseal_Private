import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '@/stores/authStore';
import { apiClient } from '@/lib/api';
import { 
  Video, 
  Calendar, 
  Clock, 
  Users, 
  Play,
  Bookmark,
  Share2,
  MessageCircle,
  Star,
  Mic,
  Camera,
  Wifi,
  AlertCircle
} from 'lucide-react';
import LoadingSpinner from '@/components/LoadingSpinner';

const LiveSessions: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuthStore();
  const queryClient = useQueryClient();

  // Fetch live sessions data
  const { data: upcomingSessions = [], isLoading: upcomingLoading } = useQuery({
    queryKey: ['live-sessions-upcoming'],
    queryFn: async () => {
      const response = await apiClient.getUpcomingLiveSessions();
      return response.data || [];
    },
  });

  const { data: pastSessions = [], isLoading: pastLoading } = useQuery({
    queryKey: ['live-sessions-past'],
    queryFn: async () => {
      const response = await apiClient.getPastLiveSessions();
      return response.data || [];
    },
  });

  // Registration mutation
  const registerMutation = useMutation({
    mutationFn: (sessionId: string) => apiClient.registerForLiveSession(sessionId),
    onSuccess: (data, sessionId) => {
      console.log('✅ Registration successful:', data);
      queryClient.invalidateQueries({ queryKey: ['live-sessions-upcoming'] });
      queryClient.invalidateQueries({ queryKey: ['live-sessions-past'] });
      alert('Successfully registered for the live session! You\'ll receive a reminder before the session starts.');
    },
    onError: (error: any) => {
      console.error('❌ Registration failed:', error);
      const errorMessage = error.response?.data?.message || 'Failed to register for session. Please try again.';
      
      if (error.response?.status === 401) {
        alert('Please log in to register for live sessions.');
        navigate('/login');
      } else if (error.response?.status === 400 && errorMessage.includes('already registered')) {
        alert('You are already registered for this session!');
      } else if (error.response?.status === 400 && errorMessage.includes('full')) {
        alert('Sorry, this session is full. Please try another session.');
      } else {
        alert(errorMessage);
      }
    },
  });

  // Join session mutation
  const joinMutation = useMutation({
    mutationFn: (sessionId: string) => apiClient.joinLiveSession(sessionId),
    onSuccess: (data) => {
      console.log('✅ Join session successful:', data);
      // In a real app, this would open the meeting URL
      if (data.data?.meeting_url) {
        window.open(data.data.meeting_url, '_blank');
      } else {
        alert('Joining live session...');
      }
    },
    onError: (error: any) => {
      console.error('❌ Join session failed:', error);
      const errorMessage = error.response?.data?.message || 'Failed to join session. Please try again.';
      
      if (error.response?.status === 401) {
        alert('Please log in to join live sessions.');
        navigate('/login');
      } else if (error.response?.status === 403) {
        alert('You are not registered for this session.');
      } else if (error.response?.status === 400 && errorMessage.includes('not currently live')) {
        alert('This session is not currently live.');
      } else {
        alert(errorMessage);
      }
    },
  });

  const handleSessionRegistration = (session: any) => {
    console.log('🎯 Live Session Registration clicked - isAuthenticated:', isAuthenticated, 'user:', user);
    
    if (!isAuthenticated) {
      console.log('🚫 Not authenticated, redirecting to login');
      navigate('/login');
      return;
    }
    
    if (!user) {
      console.log('🚫 No user data, redirecting to login');
      navigate('/login');
      return;
    }
    
    console.log('✅ User authenticated, proceeding with session registration');
    
    // Check if session is full
    if (session.attendees >= session.max_attendees) {
      alert('Sorry, this session is full. Please try another session.');
      return;
    }
    
    // Use the mutation to register
    registerMutation.mutate(session._id);
  };

  const handleJoinSession = (session: any) => {
    console.log('🎯 Join Live Session clicked - isAuthenticated:', isAuthenticated, 'user:', user);
    
    if (!isAuthenticated) {
      console.log('🚫 Not authenticated, redirecting to login');
      navigate('/login');
      return;
    }
    
    if (!user) {
      console.log('🚫 No user data, redirecting to login');
      navigate('/login');
      return;
    }
    
    console.log('✅ User authenticated, proceeding to join session');
    
    // Use the mutation to join
    joinMutation.mutate(session._id);
  };

  // Get live session for the banner
  const liveSession = upcomingSessions.find(session => session.is_live);

  if (upcomingLoading || pastLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Live Sessions
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Join interactive live sessions with expert instructors and fellow learners
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Live Now Banner */}
        <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-6 mb-8 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
              <span className="font-semibold">LIVE NOW</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm">{liveSession?.title || 'No live sessions'}</span>
              {liveSession && (
                <button 
                  onClick={() => handleJoinSession(liveSession)}
                  className="bg-white text-red-600 px-4 py-2 rounded-xl font-medium hover:bg-gray-100 transition-colors"
                >
                  Join Now
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Upcoming Sessions */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Upcoming Sessions
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingSessions.map((session) => (
              <div key={session._id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="relative">
                  <img 
                    src={session.thumbnail} 
                    alt={session.title}
                    className="w-full h-48 object-cover"
                  />
                  {session.isLive && (
                    <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center">
                      <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                      LIVE
                    </div>
                  )}
                  <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                    {session.duration_minutes} min
                  </div>
                  <button className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Play className="w-12 h-12 text-white" />
                  </button>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      {session.title}
                    </h3>
                    <div className="flex space-x-2">
                      <button className="p-2 text-gray-500 hover:text-blue-600 transition-colors">
                        <Bookmark className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-500 hover:text-green-600 transition-colors">
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 mb-4">
                    <img 
                      src={session.instructor_avatar} 
                      alt={session.instructor_name}
                      className="w-8 h-8 rounded-full"
                    />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white text-sm">
                        {session.instructor_name}
                      </p>
                      <div className="flex items-center space-x-2 text-xs text-gray-600 dark:text-gray-400">
                        <Star className="w-3 h-3 text-yellow-500" />
                        <span>{session.instructor_rating}</span>
                        <span>•</span>
                        <span>{session.instructor_students} students</span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                    {session.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {session.tags.map((tag, index) => (
                      <span 
                        key={index}
                        className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {new Date(session.session_date).toLocaleDateString()}
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {session.session_time}
                        </div>
                      </div>
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <Users className="w-4 h-4 mr-1" />
                        {session.attendees}/{session.max_attendees}
                      </div>
                    </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {session.is_free ? (
                        <span className="text-green-600 font-semibold">Free</span>
                      ) : (
                        <>
                          <span className="text-2xl font-bold text-gray-900 dark:text-white">
                            ${session.price}
                          </span>
                        </>
                      )}
                    </div>
                    <button 
                      onClick={() => session.is_live ? handleJoinSession(session) : handleSessionRegistration(session)}
                      disabled={registerMutation.isPending || joinMutation.isPending}
                      className={`px-6 py-2 rounded-xl font-medium transition-colors duration-200 ${
                        session.is_live 
                          ? 'bg-red-600 hover:bg-red-700 text-white disabled:bg-red-400'
                          : 'bg-blue-600 hover:bg-blue-700 text-white disabled:bg-blue-400'
                      }`}
                    >
                      {registerMutation.isPending || joinMutation.isPending ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          {session.is_live ? 'Joining...' : 'Registering...'}
                        </div>
                      ) : (
                        session.is_live ? 'Join Live' : 'Register'
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Past Sessions */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Past Sessions
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pastSessions.map((session) => (
              <div key={session._id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
                <div className="relative">
                  <img 
                    src={session.thumbnail} 
                    alt={session.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <Play className="w-12 h-12 text-white" />
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {session.title}
                  </h3>
                  
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {session.instructor_name}
                    </p>
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                      <Star className="w-4 h-4 text-yellow-500 mr-1" />
                      {session.instructor_rating}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-4">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {new Date(session.session_date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {session.duration_minutes} min
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {session.attendees} attendees
                    </span>
                    <button className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                      Watch Replay
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Session Features */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Why Join Live Sessions?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mic className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Interactive Learning
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Ask questions in real-time and get immediate feedback from instructors
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Community Experience
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Connect with fellow learners and build your professional network
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Camera className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Hands-on Practice
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Follow along with live coding sessions and practical demonstrations
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveSessions;


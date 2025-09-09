import { useState, useEffect, useRef } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  MessageSquare, Send, User, Briefcase, Search, MoreVertical, 
  Phone, Video, Paperclip, Smile, ArrowLeft, Plus, BookOpen,
  Users, Clock, CheckCircle, Star, Filter, Archive, Trash2
} from 'lucide-react';
import { apiClient } from '@/lib/api';
import { Message, User as UserType } from '@/types';
import { formatRelativeTime, formatDate } from '@/utils';
import { useAuthStore } from '@/stores/authStore';
import { Link } from 'react-router-dom';

interface Conversation {
  id: string;
  participants: UserType[];
  lastMessage: Message;
  unreadCount: number;
  isActive: boolean;
}

const Messages = () => {
  const { isAuthenticated, user } = useAuthStore();
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCompose, setShowCompose] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const queryClient = useQueryClient();

  const { data: messagesResponse, isLoading, error } = useQuery({
    queryKey: ['messages'],
    queryFn: () => apiClient.getMessages(),
    enabled: isAuthenticated,
    retry: false,
  });

  const sendMessageMutation = useMutation({
    mutationFn: (data: { receiver_id: string; job_id?: string; content: string }) => 
      apiClient.sendMessage(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messages'] });
      setNewMessage('');
    },
  });

  const messages = messagesResponse?.data || [];

  // Add welcome message for new users if no messages exist
  const messagesWithWelcome = messages.length === 0 && isAuthenticated && user ? [
    {
      _id: 'welcome-message',
      sender_id: 'manager',
      receiver_id: user._id,
      content: `Welcome to Courseal, ${user.name}! 👋\n\nI'm Alex Chen, your dedicated learning manager here at Courseal. I'm here to help you:\n\n• Find the perfect courses for your goals\n• Optimize your learning path\n• Navigate the enrollment process\n• Connect with top instructors\n\nFeel free to reach out anytime with questions about your learning journey. I'm here to support your success!\n\nBest regards,\nAlex Chen\nLearning Manager, Courseal`,
      created_at: new Date().toISOString(),
      sender: {
        _id: 'manager',
        name: 'Alex Chen',
        email: 'alex.chen@courseal.com',
        role: 'admin',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        profilePhoto: '/manager-photo.jpg'
      },
      receiver: user
    } as Message
  ] : messages;

  // Group messages into conversations
  const conversations = messagesWithWelcome.reduce((acc: Conversation[], message: Message) => {
    const otherUserId = message.sender_id === user?._id ? message.receiver_id : message.sender_id;
    const conversationId = [user?._id, otherUserId].sort().join('_');
    
    const existingConversation = acc.find(c => c.id === conversationId);
    
    if (existingConversation) {
      // Update last message if this one is newer
      if (new Date(message.created_at) > new Date(existingConversation.lastMessage.created_at)) {
        existingConversation.lastMessage = message;
      }
      // Increment unread count if message is from other user and not read
      if (message.sender_id !== user?._id && !message.read_at) {
        existingConversation.unreadCount++;
      }
    } else {
      // Create new conversation
      acc.push({
        id: conversationId,
        participants: [
          { 
            _id: otherUserId, 
            name: message.sender?.name || 'Unknown User', 
            email: message.sender?.email || '',
            role: message.sender?.role || 'student',
            created_at: message.sender?.created_at || new Date().toISOString(),
            updated_at: message.sender?.updated_at || new Date().toISOString()
          }
        ],
        lastMessage: message,
        unreadCount: message.sender_id !== user?._id && !message.read_at ? 1 : 0,
        isActive: false
      });
    }
    
    return acc;
  }, []);

  // Filter conversations based on active filter
  const filteredConversations = conversations.filter(conversation => {
    switch (activeFilter) {
      case 'unread':
        return conversation.unreadCount > 0;
      case 'instructors':
        return conversation.participants.some(p => p.role === 'instructor');
      case 'students':
        return conversation.participants.some(p => p.role === 'student');
      case 'all':
      default:
        return true;
    }
  });

  // Search conversations
  const searchedConversations = filteredConversations.filter(conversation =>
    conversation.participants.some(participant =>
      participant.name.toLowerCase().includes(searchQuery.toLowerCase())
    ) ||
    conversation.lastMessage.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return;

    const receiverId = selectedConversation.participants[0]._id;
    sendMessageMutation.mutate({
      receiver_id: receiverId,
      content: newMessage.trim()
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selectedConversation]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Access Denied</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">Please log in to view your messages.</p>
          <Link
            to="/login"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
          >
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Messages</h1>
                <p className="text-gray-600 dark:text-gray-400">Connect with instructors and students</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                <Archive className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                <Filter className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setShowCompose(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                New Message
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Conversations List */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
              {/* Search */}
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search messages..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Filters */}
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                <div className="flex gap-1 flex-wrap overflow-x-auto">
                  {[
                    { key: 'all', label: 'All', icon: MessageSquare },
                    { key: 'unread', label: 'Unread', icon: Clock },
                    { key: 'instructors', label: 'Instructors', icon: BookOpen },
                    { key: 'students', label: 'Students', icon: Users }
                  ].map((filter) => (
                    <button
                      key={filter.key}
                      onClick={() => setActiveFilter(filter.key)}
                      className={`flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap min-w-fit ${
                        activeFilter === filter.key
                          ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                          : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      <filter.icon className="w-3 h-3" />
                      <span>{filter.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Conversations List */}
              <div className="max-h-[600px] overflow-y-auto">
                {searchedConversations.length === 0 ? (
                  <div className="p-6 text-center">
                    <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500 dark:text-gray-400">No messages found</p>
                  </div>
                ) : (
                  searchedConversations.map((conversation) => {
                    const participant = conversation.participants[0];
                    const isUnread = conversation.unreadCount > 0;
                    const isSelected = selectedConversation?.id === conversation.id;
                    
                    return (
                      <div
                        key={conversation.id}
                        onClick={() => setSelectedConversation(conversation)}
                        className={`p-4 cursor-pointer transition-colors border-b border-gray-100 dark:border-gray-700 last:border-b-0 ${
                          isSelected 
                            ? 'bg-blue-50 dark:bg-blue-900/20' 
                            : 'hover:bg-gray-50 dark:hover:bg-gray-700'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="relative">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-semibold">
                              {participant.name.charAt(0).toUpperCase()}
                            </div>
                            {isUnread && (
                              <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                                <span className="text-xs text-white font-medium">
                                  {conversation.unreadCount > 9 ? '9+' : conversation.unreadCount}
                                </span>
                              </div>
                            )}
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <h3 className={`font-semibold truncate ${
                                isUnread ? 'text-gray-900 dark:text-white' : 'text-gray-700 dark:text-gray-300'
                              }`}>
                                {participant.name}
                              </h3>
                              <span className="text-xs text-gray-500 dark:text-gray-400">
                                {formatRelativeTime(conversation.lastMessage.created_at)}
                              </span>
                            </div>
                            
                                                         <div className="flex items-center gap-2 mb-1">
                               <span className={`text-xs px-2 py-1 rounded-full ${
                                 participant.role === 'instructor' 
                                   ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
                                   : participant.role === 'student'
                                   ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                   : 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400'
                               }`}>
                                 {participant.role === 'instructor' ? 'Instructor' : 
                                  participant.role === 'student' ? 'Student' : 
                                  participant.role === 'institution' ? 'Institution' : 
                                  participant.role === 'admin' ? 'Admin' : participant.role}
                               </span>
                             </div>
                            
                            <p className={`text-sm truncate ${
                              isUnread ? 'text-gray-900 dark:text-white font-medium' : 'text-gray-600 dark:text-gray-400'
                            }`}>
                              {conversation.lastMessage.content}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          {/* Main Content - Chat Area */}
          <div className="lg:col-span-3">
            {selectedConversation ? (
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 h-[600px] flex flex-col">
                {/* Chat Header */}
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => setSelectedConversation(null)}
                        className="lg:hidden p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                      >
                        <ArrowLeft className="w-5 h-5" />
                      </button>
                      
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-semibold">
                        {selectedConversation.participants[0].name.charAt(0).toUpperCase()}
                      </div>
                      
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {selectedConversation.participants[0].name}
                        </h3>
                                                 <div className="flex items-center gap-2">
                           <span className={`text-xs px-2 py-1 rounded-full ${
                             selectedConversation.participants[0].role === 'instructor' 
                               ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
                               : selectedConversation.participants[0].role === 'student'
                               ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                               : 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400'
                           }`}>
                             {selectedConversation.participants[0].role === 'instructor' ? 'Instructor' : 
                              selectedConversation.participants[0].role === 'student' ? 'Student' : 
                              selectedConversation.participants[0].role === 'institution' ? 'Institution' : 
                              selectedConversation.participants[0].role === 'admin' ? 'Admin' : selectedConversation.participants[0].role}
                           </span>
                           <span className="text-xs text-gray-500 dark:text-gray-400">
                             {selectedConversation.participants[0].email}
                           </span>
                         </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                        <Phone className="w-5 h-5" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                        <Video className="w-5 h-5" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {messagesWithWelcome
                    .filter(message => {
                      const otherUserId = message.sender_id === user?._id ? message.receiver_id : message.sender_id;
                      const conversationId = [user?._id, otherUserId].sort().join('_');
                      return conversationId === selectedConversation.id;
                    })
                    .map((message) => {
                      const isOwnMessage = message.sender_id === user?._id;
                      
                      return (
                        <div
                          key={message._id}
                          className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
                        >
                          <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                            isOwnMessage
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                          }`}>
                            <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                            <p className={`text-xs mt-2 ${
                              isOwnMessage ? 'text-blue-100' : 'text-gray-500 dark:text-gray-400'
                            }`}>
                              {formatRelativeTime(message.created_at)}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  <div ref={messagesEndRef} />
                </div>

                {/* Message Input */}
                <div className="p-6 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-end gap-3">
                    <div className="flex-1">
                      <textarea
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Type your message..."
                        rows={3}
                        className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                      />
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <button className="p-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                        <Paperclip className="w-5 h-5" />
                      </button>
                      <button className="p-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                        <Smile className="w-5 h-5" />
                      </button>
                      <button
                        onClick={handleSendMessage}
                        disabled={!newMessage.trim() || sendMessageMutation.isPending}
                        className="p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Send className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 h-[600px] flex items-center justify-center">
                <div className="text-center">
                  <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Select a conversation</h3>
                  <p className="text-gray-600 dark:text-gray-400">Choose a conversation from the list to start messaging</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;


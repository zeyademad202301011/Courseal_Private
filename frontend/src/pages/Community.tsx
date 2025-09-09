import React from 'react';
import { 
  Users, 
  MessageCircle, 
  TrendingUp, 
  Heart,
  Share2,
  Bookmark,
  MoreHorizontal,
  Send,
  Smile,
  Image,
  Link
} from 'lucide-react';

const Community: React.FC = () => {
  const communityPosts = [
    {
      id: 1,
      author: {
        name: 'Sarah Johnson',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
        role: 'Student',
        verified: true
      },
      content: 'Just completed the React Fundamentals course! 🎉 The hands-on projects really helped me understand the concepts better. Highly recommend for anyone starting with React!',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop',
      likes: 124,
      comments: 23,
      shares: 8,
      timestamp: '2 hours ago',
      tags: ['React', 'JavaScript', 'Web Development']
    },
    {
      id: 2,
      author: {
        name: 'Mike Chen',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
        role: 'Instructor',
        verified: true
      },
      content: 'Excited to announce my new course on Advanced Data Structures! This will cover everything from basic arrays to complex tree structures. Who\'s ready to level up their programming skills? 💪',
      image: null,
      likes: 89,
      comments: 15,
      shares: 12,
      timestamp: '5 hours ago',
      tags: ['Data Structures', 'Algorithms', 'Programming']
    },
    {
      id: 3,
      author: {
        name: 'Emily Davis',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
        role: 'Student',
        verified: false
      },
      content: 'Looking for study buddies for the Machine Learning course! Anyone in the EST timezone want to form a study group? We can meet weekly to discuss concepts and work on projects together.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      likes: 67,
      comments: 31,
      shares: 5,
      timestamp: '1 day ago',
      tags: ['Machine Learning', 'Study Group', 'Collaboration']
    }
  ];

  const trendingTopics = [
    { name: 'React Hooks', posts: 156, trending: true },
    { name: 'Python for Data Science', posts: 89, trending: true },
    { name: 'UI/UX Design', posts: 234, trending: false },
    { name: 'Mobile Development', posts: 67, trending: false },
    { name: 'DevOps Practices', posts: 45, trending: true }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Community
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Connect with fellow learners, share your progress, and get inspired
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Create Post */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Share Your Progress
              </h3>
              <div className="space-y-3">
                <textarea 
                  placeholder="What's on your mind?"
                  className="w-full p-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  rows={3}
                />
                <div className="flex items-center justify-between">
                  <div className="flex space-x-2">
                    <button className="p-2 text-gray-500 hover:text-blue-600 transition-colors">
                      <Image className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-gray-500 hover:text-blue-600 transition-colors">
                      <Link className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-gray-500 hover:text-blue-600 transition-colors">
                      <Smile className="w-5 h-5" />
                    </button>
                  </div>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-medium transition-colors duration-200 flex items-center">
                    <Send className="w-4 h-4 mr-2" />
                    Post
                  </button>
                </div>
              </div>
            </div>

            {/* Trending Topics */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Trending Topics
              </h3>
              <div className="space-y-3">
                {trendingTopics.map((topic, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors cursor-pointer">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {topic.name}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {topic.posts} posts
                      </p>
                    </div>
                    {topic.trending && (
                      <TrendingUp className="w-4 h-4 text-orange-500" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Community Stats */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Community Stats
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Active Learners</span>
                  <span className="font-semibold text-gray-900 dark:text-white">12,847</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Posts Today</span>
                  <span className="font-semibold text-gray-900 dark:text-white">234</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Study Groups</span>
                  <span className="font-semibold text-gray-900 dark:text-white">156</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="space-y-6">
              {communityPosts.map((post) => (
                <div key={post.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
                  {/* Post Header */}
                  <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <img 
                          src={post.author.avatar} 
                          alt={post.author.name}
                          className="w-10 h-10 rounded-full"
                        />
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="font-semibold text-gray-900 dark:text-white">
                              {post.author.name}
                            </h3>
                            {post.author.verified && (
                              <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                                <span className="text-white text-xs">✓</span>
                              </div>
                            )}
                          </div>
                          <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                            <span>{post.author.role}</span>
                            <span>•</span>
                            <span>{post.timestamp}</span>
                          </div>
                        </div>
                      </div>
                      <button className="p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
                        <MoreHorizontal className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Post Content */}
                  <div className="p-6">
                    <p className="text-gray-900 dark:text-white mb-4">
                      {post.content}
                    </p>
                    
                    {post.image && (
                      <img 
                        src={post.image} 
                        alt="Post content"
                        className="w-full rounded-xl mb-4"
                      />
                    )}

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.map((tag, index) => (
                        <span 
                          key={index}
                          className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-xs font-medium"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    {/* Post Actions */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex items-center space-x-6">
                        <button className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-red-500 transition-colors">
                          <Heart className="w-5 h-5" />
                          <span>{post.likes}</span>
                        </button>
                        <button className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors">
                          <MessageCircle className="w-5 h-5" />
                          <span>{post.comments}</span>
                        </button>
                        <button className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-green-500 transition-colors">
                          <Share2 className="w-5 h-5" />
                          <span>{post.shares}</span>
                        </button>
                      </div>
                      <button className="text-gray-600 dark:text-gray-400 hover:text-yellow-500 transition-colors">
                        <Bookmark className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;





import React from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  Calendar, 
  Users, 
  BarChart3,
  ArrowUpRight,
  Download,
  Eye,
  CreditCard,
  Wallet
} from 'lucide-react';

const Earnings: React.FC = () => {
  const earningsData = {
    totalEarnings: 15420.50,
    thisMonth: 3240.75,
    lastMonth: 2890.30,
    totalStudents: 1247,
    totalCourses: 8,
    monthlyGrowth: 12.1
  };

  const recentTransactions = [
    {
      id: 1,
      course: 'Advanced React Development',
      student: 'Sarah Johnson',
      amount: 89.99,
      date: '2024-01-15',
      status: 'completed'
    },
    {
      id: 2,
      course: 'Web Development Bootcamp',
      student: 'Mike Chen',
      amount: 199.99,
      date: '2024-01-14',
      status: 'completed'
    },
    {
      id: 3,
      course: 'JavaScript Fundamentals',
      student: 'Emily Davis',
      amount: 49.99,
      date: '2024-01-13',
      status: 'pending'
    },
    {
      id: 4,
      course: 'CSS Mastery Course',
      student: 'Alex Thompson',
      amount: 79.99,
      date: '2024-01-12',
      status: 'completed'
    }
  ];

  const monthlyEarnings = [
    { month: 'Jan', earnings: 3240 },
    { month: 'Feb', earnings: 2890 },
    { month: 'Mar', earnings: 3150 },
    { month: 'Apr', earnings: 2980 },
    { month: 'May', earnings: 3420 },
    { month: 'Jun', earnings: 3780 }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Earnings Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Track your course earnings and financial performance
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Total Earnings
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  ${earningsData.totalEarnings.toLocaleString()}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  This Month
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  ${earningsData.thisMonth.toLocaleString()}
                </p>
                <p className="text-sm text-green-600 flex items-center">
                  <ArrowUpRight className="w-4 h-4 mr-1" />
                  +{earningsData.monthlyGrowth}%
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Total Students
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {earningsData.totalStudents.toLocaleString()}
                </p>
              </div>
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Active Courses
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {earningsData.totalCourses}
                </p>
              </div>
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Transactions */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Recent Transactions
              </h2>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                View All
              </button>
            </div>
            
            <div className="space-y-4">
              {recentTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {transaction.course}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {transaction.student}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">
                      {new Date(transaction.date).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900 dark:text-white">
                      ${transaction.amount}
                    </p>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      transaction.status === 'completed' 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                        : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
                    }`}>
                      {transaction.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Monthly Chart */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
              Monthly Earnings
            </h2>
            
            <div className="space-y-4">
              {monthlyEarnings.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {item.month}
                  </span>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${(item.earnings / 4000) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">
                      ${item.earnings.toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
            Quick Actions
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="flex items-center justify-center space-x-2 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-xl hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors duration-200">
              <Download className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-blue-600">Download Report</span>
            </button>
            
            <button className="flex items-center justify-center space-x-2 p-4 bg-green-50 dark:bg-green-900/30 rounded-xl hover:bg-green-100 dark:hover:bg-green-900/50 transition-colors duration-200">
              <Wallet className="w-5 h-5 text-green-600" />
              <span className="font-medium text-green-600">Withdraw Funds</span>
            </button>
            
            <button className="flex items-center justify-center space-x-2 p-4 bg-purple-50 dark:bg-purple-900/30 rounded-xl hover:bg-purple-100 dark:hover:bg-purple-900/50 transition-colors duration-200">
              <Eye className="w-5 h-5 text-purple-600" />
              <span className="font-medium text-purple-600">View Analytics</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Earnings;





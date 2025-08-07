import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FileText, 
  Calendar, 
  Clock, 
  Image, 
  Users, 
  Settings, 
  LogOut,
  BarChart3,
  MessageSquare,
  Bell,
  ArrowRight,
  Menu,
  Link as LinkIcon,
  Palette,
  Download,
  Database,
  Trophy
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { STORAGE_CONFIG } from '../config/storage';
import { useContentData } from '../hooks/useContentData';

const AdminDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { getSiteSetting } = useContentData();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const dashboardStats = [
    {
      title: 'Site Content Items',
      value: '12',
      change: '+2 this week',
      icon: FileText,
      color: 'bg-blue-500'
    },
    {
      title: 'Class Schedules',
      value: '30',
      change: 'Next 30 days',
      icon: Clock,
      color: 'bg-green-500'
    },
    {
      title: 'Active Events',
      value: '8',
      change: '+3 this month',
      icon: Calendar,
      color: 'bg-purple-500'
    },
    {
      title: 'Contact Messages',
      value: '5',
      change: '2 unread',
      icon: MessageSquare,
      color: 'bg-orange-500'
    }
  ];

  const quickActions = [
    {
      title: 'Content Management',
      description: 'Manage all website content including hero slides, about cards, team members, contact info, footer, navigation, class schedule, and site settings',
      icon: FileText,
      href: '/admin/content',
      color: 'from-blue-500 to-blue-600',
      features: ['Hero slides', 'About cards', 'Team members', 'Contact info', 'Footer sections', 'Navigation menu', 'Class schedule', 'Site settings']
    }
  ];

  const recentActivity = [
    {
      action: 'Content updated',
      details: 'Hero section text modified',
      time: '2 hours ago',
      icon: FileText
    },
    {
      action: 'Class schedule imported',
      details: 'January 2025 schedule via API',
      time: '5 hours ago',
      icon: Clock
    },
    {
      action: 'New event created',
      details: 'Community Iftar scheduled',
      time: '1 day ago',
      icon: Calendar
    },
    {
      action: 'Footer updated',
      details: 'Social media links modified',
      time: '2 days ago',
      icon: LinkIcon
    },
    {
      action: 'Navigation updated',
      details: 'Menu items reordered',
      time: '3 days ago',
      icon: Menu
    }
  ];

  const siteTitle = getSiteSetting('site_title') || 'Sports Club';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo and Title */}
            <div className="flex items-center space-x-4">
              <Link to="/" className="flex items-center space-x-3">
                <div className="bg-teal-600 p-2 rounded-full">
                  <Trophy className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">{siteTitle}</h1>
                  <p className="text-sm text-gray-600">Admin Dashboard</p>
                </div>
              </Link>
            </div>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-600 hover:text-gray-900 transition-colors">
                <Bell className="h-6 w-6" />
                <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full"></span>
              </button>
              
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                  <p className="text-xs text-gray-600">{user?.role}</p>
                </div>
                <div className="h-8 w-8 bg-teal-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">
                    {user?.name?.charAt(0)}
                  </span>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors"
              >
                <LogOut className="h-5 w-5" />
                <span className="text-sm font-medium">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.name}!
          </h2>
          <p className="text-gray-600">
            Manage your sports club's digital presence and community engagement.
          </p>
        </div>

        {/* Storage Mode Notice */}
        {STORAGE_CONFIG.mode === 'database' && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
            <div className="flex items-start space-x-4">
              <Database className="h-6 w-6 text-blue-600 mt-1" />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-blue-900 mb-2">Database Storage Mode</h3>
                <p className="text-blue-800 mb-4">
                  You're currently using database storage. Want to switch to JSON file storage for easier backup and version control?
                </p>
                <Link
                  to="/admin/export"
                  className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  <Download className="h-4 w-4" />
                  <span>Export to JSON Storage</span>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {dashboardStats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className={`${stat.color} p-3 rounded-lg`}>
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  <BarChart3 className="h-5 w-5 text-gray-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
                  <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-xs text-green-600">{stat.change}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Management Tools</h3>
            <div className="grid gap-6">
              {quickActions.map((action, index) => {
                const IconComponent = action.icon;
                return (
                  <Link
                    key={index}
                    to={action.href}
                    className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-all duration-300 group"
                  >
                    <div className={`bg-gradient-to-r ${action.color} p-3 rounded-lg w-fit mb-4 group-hover:scale-110 transition-transform`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors">
                      {action.title}
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {action.description}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {action.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center text-xs text-gray-500">
                          <div className="w-1 h-1 bg-teal-500 rounded-full mr-2"></div>
                          {feature}
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center text-teal-600 text-sm font-medium mt-4 group-hover:translate-x-1 transition-transform">
                      <span>Manage All Content</span>
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Recent Activity */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h3>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6">
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => {
                    const IconComponent = activity.icon;
                    return (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="bg-gray-100 p-2 rounded-lg">
                          <IconComponent className="h-4 w-4 text-gray-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900">
                            {activity.action}
                          </p>
                          <p className="text-sm text-gray-600">
                            {activity.details}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            {activity.time}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="px-6 py-3 bg-gray-50 rounded-b-xl">
                <Link 
                  to="/admin/content" 
                  className="text-sm font-medium text-teal-600 hover:text-teal-700 transition-colors"
                >
                  Manage content →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Actions */}
        <div className="mt-8 bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Links</h3>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/admin/content"
              className="flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg transition-colors"
            >
              <Settings className="h-4 w-4 text-gray-600" />
              <span className="text-sm font-medium text-gray-700">Content Management</span>
            </Link>
            {STORAGE_CONFIG.mode === 'database' && (
              <Link
                to="/admin/export"
                className="flex items-center space-x-2 bg-blue-100 hover:bg-blue-200 px-4 py-2 rounded-lg transition-colors"
              >
                <Download className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-700">Export Data</span>
              </Link>
            )}
            <Link
              to="/"
              className="flex items-center space-x-2 bg-teal-100 hover:bg-teal-200 px-4 py-2 rounded-lg transition-colors"
            >
              <Trophy className="h-4 w-4 text-teal-600" />
              <span className="text-sm font-medium text-teal-700">View Website</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
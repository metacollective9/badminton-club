import React, { useState } from 'react';
import { 
  FileText, 
  Users, 
  Mail, 
  Link as LinkIcon, 
  Menu, 
  Settings, 
  Clock,
  Calendar,
  ArrowLeft,
  Layout,
  Type,
  Trophy
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

// Import individual management components
import SectionContentManagement from './SectionContentManagement';
import HeroSlidesManagement from './HeroSlidesManagement';
import AboutCardsManagement from './AboutCardsManagement';
import TeamMembersManagement from './TeamMembersManagement';
import ContactInfoManagement from './ContactInfoManagement';
import FooterManagement from './FooterManagement';
import NavigationManagement from './NavigationManagement';
import SiteSettingsManagement from './SiteSettingsManagement';
import ClassScheduleManagement from './ClassScheduleManagement';
import EventsManagement from './EventsManagement';
import PageLayoutManagement from './PageLayoutManagement';

const ContentManagement: React.FC = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('section-content');

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  const tabs = [
    { id: 'section-content', label: 'Section Content', icon: Type, count: 8 },
    { id: 'page-layout', label: 'Page Layout', icon: Layout, count: 6 },
    { id: 'hero-slides', label: 'Hero Slides', icon: FileText, count: 3 },
    { id: 'about-cards', label: 'About Cards', icon: FileText, count: 3 },
    { id: 'team-members', label: 'Team Members', icon: Users, count: 4 },
    { id: 'contact-info', label: 'Contact Info', icon: Mail, count: 3 },
    { id: 'footer-content', label: 'Footer Content', icon: LinkIcon, count: 4 },
    { id: 'navigation', label: 'Navigation', icon: Menu, count: 6 },
    { id: 'site-settings', label: 'Site Settings', icon: Settings, count: 8 },
    { id: 'class-schedule', label: 'Class Schedule', icon: Clock, count: 31 },
    { id: 'events', label: 'Events', icon: Calendar, count: 12 }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'section-content':
        return <SectionContentManagement />;
      case 'page-layout':
        return <PageLayoutManagement />;
      case 'hero-slides':
        return <HeroSlidesManagement />;
      case 'about-cards':
        return <AboutCardsManagement />;
      case 'team-members':
        return <TeamMembersManagement />;
      case 'contact-info':
        return <ContactInfoManagement />;
      case 'footer-content':
        return <FooterManagement />;
      case 'navigation':
        return <NavigationManagement />;
      case 'site-settings':
        return <SiteSettingsManagement />;
      case 'class-schedule':
        return <ClassScheduleManagement />;
      case 'events':
        return <EventsManagement />;
      default:
        return <SectionContentManagement />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo and Title */}
            <div className="flex items-center space-x-4">
              <Link to="/admin" className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">
                <ArrowLeft className="h-5 w-5" />
                <span className="text-sm font-medium">Back to Dashboard</span>
              </Link>
              <div className="h-6 w-px bg-gray-300"></div>
              <div className="flex items-center space-x-3">
                <div className="bg-teal-600 p-2 rounded-full">
                  <Trophy className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">Content Management</h1>
                  <p className="text-sm text-gray-600">Manage all website content</p>
                </div>
              </div>
            </div>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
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
                className="text-gray-600 hover:text-red-600 transition-colors text-sm font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Tab Navigation */}
          <div className="border-b border-gray-200">
            <nav className="flex overflow-x-auto">
              {tabs.map((tab) => {
                const IconComponent = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'border-teal-500 text-teal-600 bg-teal-50'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <IconComponent className="h-4 w-4" />
                    <span>{tab.label}</span>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      activeTab === tab.id
                        ? 'bg-teal-100 text-teal-700'
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentManagement;
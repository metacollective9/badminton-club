import React, { useState, useEffect } from 'react';
import { Menu, X, Settings } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useContentData } from '../hooks/useContentData';

// Custom Club Icon Component
const ClubIcon: React.FC<{ className?: string }> = ({ className = "h-8 w-8" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17 2H7v2H2v2c0 3.31 2.69 6 6 6h1v2.28A2 2 0 0 0 9 16v2H7v2h10v-2h-2v-2a2 2 0 0 0-1-1.72V10h1c3.31 0 6-2.69 6-6V4h-5V2z" />
  </svg>
);

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const [activeSection, setActiveSection] = useState<string>('Home');
  const { user, isAuthenticated } = useAuth();
  const { navigationItems, getSiteSetting, isLoading } = useContentData();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (isMenuOpen && !target.closest('.mobile-menu') && !target.closest('.menu-button')) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isMenuOpen]);

  // Track active section for navigation highlight
  useEffect(() => {
    const sectionIds = ['home', 'about', 'class-schedule', 'events', 'team', 'contact'];
    const handleScroll = () => {
      let found = 'Home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 80 && rect.bottom > 80) {
            found = id.charAt(0).toUpperCase() + id.slice(1).replace('-', ' ');
            break;
          }
        }
      }
      setActiveSection(found);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Get site title, tagline, and logo from CMS or use fallback
  const siteTitle = getSiteSetting('site_title') || 'Sports Club';
  const siteTagline = getSiteSetting('site_tagline') || 'Community • Health • Unity';
  const siteLogo = getSiteSetting('site_logo') || '';

  // Use navigation items from CMS or fallback
  const fallbackNavigationItems = [
    { name: 'Home', href: '/#home' },
    { name: 'About', href: '/#about' },
    { name: 'Class Times', href: '/#class-schedule' },
    { name: 'Events', href: '/events' },
    { name: 'Team', href: '/#team' },
    { name: 'Contact', href: '/#contact' }
  ];

  const navigationItemsToUse = navigationItems.length > 0 
    ? navigationItems.filter(item => !item.admin_only || (isAuthenticated && user?.role === 'admin'))
    : fallbackNavigationItems;

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleNavClick = (href: string) => {
    if (href.startsWith('/#')) {
      // If we're not on the home page, navigate to home first
      if (location.pathname !== '/') {
        window.location.href = href;
      } else {
        // We're on home page, just scroll to section
        const sectionId = href.substring(2);
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    } else {
      // External navigation
      window.location.href = href;
    }
    setIsMenuOpen(false);
  };

  if (isLoading) {
    return (
      <header className="sticky top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="animate-pulse flex items-center space-x-3">
              <div className="bg-gray-300 p-2 rounded-full w-12 h-12"></div>
              <div>
                <div className="bg-gray-300 h-6 w-32 rounded mb-1"></div>
                <div className="bg-gray-300 h-4 w-24 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <>
      {/* Main Header - Sticky */}
      <header 
        className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200' 
            : 'bg-black/20 backdrop-blur-sm border-b border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo and Club Name */}
            <div className="flex items-center space-x-3">
              {siteLogo ? (
                <div className="rounded-full flex items-center justify-center h-12 w-12">
                  <img src={siteLogo} alt="Logo" className="h-12 w-12 object-cover rounded-full" />
                </div>
              ) : (
                <div className={`p-2 rounded-full transition-all duration-300 ${
                  isScrolled 
                    ? 'bg-teal-600' 
                    : 'bg-white/20 backdrop-blur-sm border border-white/30'
                }`}>
                  <ClubIcon className={`h-8 w-8 ${
                    isScrolled ? 'text-white' : 'text-white'
                  }`} />
                </div>
              )}
              <div>
                <h1 className={`text-2xl lg:text-3xl font-bold transition-colors duration-300 ${
                  isScrolled ? 'text-gray-900' : 'text-white drop-shadow-lg'
                }`}>
                  {siteTitle}
                </h1>
                <p className={`text-sm transition-colors duration-300 ${
                  isScrolled ? 'text-gray-600' : 'text-white/90 drop-shadow-md'
                }`}>
                  {siteTagline}
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8" role="navigation" aria-label="Main navigation">
              {navigationItemsToUse.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item.href)}
                  className={`font-medium transition-all duration-300 hover:scale-105 min-w-[44px] min-h-[44px] flex items-center justify-center px-2 ${
                    isScrolled
                      ? 'text-gray-700 hover:text-teal-600'
                      : 'text-white hover:text-amber-300 drop-shadow-md'
                  } ${activeSection === item.name ? 'underline underline-offset-4 decoration-teal-600' : ''}`}
                  aria-current={activeSection === item.name ? 'page' : undefined}
                >
                  {item.name}
                </button>
              ))}
              
              {/* Admin Link for authenticated users */}
              {isAuthenticated && user?.role === 'admin' && (
                <button
                  onClick={() => window.location.href = '/admin'}
                  className={`font-medium transition-all duration-300 hover:scale-105 min-w-[44px] min-h-[44px] flex items-center justify-center px-2 space-x-1 ${
                    isScrolled
                      ? 'text-gray-700 hover:text-teal-600'
                      : 'text-white hover:text-amber-300 drop-shadow-md'
                  }`}
                  title="Admin Dashboard"
                >
                  <Settings className="h-4 w-4" />
                  <span>Admin</span>
                </button>
              )}
              
              <button className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 min-w-[44px] min-h-[44px] flex items-center justify-center ${
                isScrolled
                  ? 'bg-teal-600 hover:bg-teal-700 text-white'
                  : 'bg-amber-500 hover:bg-amber-400 text-white shadow-lg'
              }`} aria-label="Donate">
                Donate
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className={`lg:hidden p-2 rounded-lg transition-all duration-300 menu-button min-w-[44px] min-h-[44px] flex items-center justify-center ${
                isScrolled
                  ? 'text-gray-700 hover:bg-gray-100'
                  : 'text-white hover:bg-white/10 backdrop-blur-sm'
              }`}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="fixed inset-0 z-40 bg-black/40 transition-opacity duration-300" aria-hidden="true"></div>
        )}
        <div
          id="mobile-navigation"
          className={`lg:hidden mobile-menu transition-all duration-300 overflow-hidden fixed top-0 left-0 right-0 z-50 ${
            isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
          role="navigation"
          aria-label="Mobile navigation"
        >
          <div className="bg-white/95 backdrop-blur-md border-t border-gray-200">
            <div className="max-w-7xl mx-auto px-4 py-4">
              <nav className="flex flex-col space-y-4">
                {navigationItemsToUse.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => handleNavClick(item.href)}
                    className={`text-gray-700 hover:text-teal-600 font-medium py-2 transition-colors duration-300 text-left min-w-[44px] min-h-[44px] flex items-center justify-start ${
                      activeSection === item.name ? 'underline underline-offset-4 decoration-teal-600' : ''
                    }`}
                    aria-current={activeSection === item.name ? 'page' : undefined}
                  >
                    {item.name}
                  </button>
                ))}
                
                {/* Admin Link for mobile */}
                {isAuthenticated && user?.role === 'admin' && (
                  <button
                    onClick={() => {
                      window.location.href = '/admin';
                      setIsMenuOpen(false);
                    }}
                    className="text-gray-700 hover:text-teal-600 font-medium py-2 transition-colors duration-300 text-left min-w-[44px] min-h-[44px] flex items-center justify-start space-x-2"
                  >
                    <Settings className="h-4 w-4" />
                    <span>Admin Dashboard</span>
                  </button>
                )}
                
                <button className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300 mt-4 min-w-[44px] min-h-[44px] flex items-center justify-center" aria-label="Donate">
                  Donate
                </button>
              </nav>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
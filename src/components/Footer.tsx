import React from 'react';
import { Mail, Phone, MapPin, Clock, Facebook, Twitter, Instagram, Youtube, Heart } from 'lucide-react';
import { useContentData } from '../hooks/useContentData';

// Custom Club Icon Component
const ClubIcon: React.FC<{ className?: string }> = ({ className = "h-8 w-8" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17 2H7v2H2v2c0 3.31 2.69 6 6 6h1v2.28A2 2 0 0 0 9 16v2H7v2h10v-2h-2v-2a2 2 0 0 0-1-1.72V10h1c3.31 0 6-2.69 6-6V4h-5V2z" />
  </svg>
);

// Icon mapping for dynamic icons
const iconMap = {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
  Clock
};

const Footer: React.FC = () => {
  const { footerContent, contactInfo, getSiteSetting, getContentSection, isLoading } = useContentData();
  const currentYear = new Date().getFullYear();

  // Get dynamic content or fallback
  const siteTitle = getSiteSetting('site_title') || 'Sports Club';
  const siteTagline = getSiteSetting('site_tagline') || 'Community • Faith • Unity';
  const contactHours = getSiteSetting('contact_hours') || 'Open Daily: 5:00 AM - 10:00 PM';
  const siteLogo = getSiteSetting('site_logo') || '';

  // Get footer sections
  const clubInfo = footerContent.find(fc => fc.section === 'club_info');
  const quickLinks = footerContent.find(fc => fc.section === 'quick_links');
  const services = footerContent.find(fc => fc.section === 'services');
  const socialLinks = footerContent.find(fc => fc.section === 'social_links');

  // Get contact info
  const phoneInfo = contactInfo.find(ci => ci.key === 'phone');
  const emailInfo = contactInfo.find(ci => ci.key === 'email');
  const addressInfo = contactInfo.find(ci => ci.key === 'address');

  // Fallback data
  const fallbackQuickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Classes', href: '#class-times' },
    { name: 'Events', href: '#events' },
    { name: 'Our Team', href: '#team' },
    { name: 'Contact', href: '#contact' }
  ];

  const fallbackServices = [
    { name: 'Daily Classes', href: '#class-times' },
    { name: 'Workshops', href: '#events' },
    { name: 'Personal Training', href: '#team' },
    { name: 'Community Outreach', href: '#team' },
    { name: 'Nutrition Advice', href: '#contact' }
  ];

  const fallbackSocialLinks = [
    { name: 'Facebook', href: '#', icon: 'Facebook' },
    { name: 'Twitter', href: '#', icon: 'Twitter' },
    { name: 'Instagram', href: '#', icon: 'Instagram' },
    { name: 'YouTube', href: '#', icon: 'Youtube' }
  ];

  if (isLoading) {
    return (
      <footer className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-4"></div>
          <p>Loading...</p>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Club Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              {siteLogo ? (
                <div className="rounded-full flex items-center justify-center h-12 w-12">
                  <img src={siteLogo} alt="Logo" className="h-12 w-12 object-cover rounded-full" />
                </div>
              ) : (
                <div className="bg-teal-600 p-2 rounded-full">
                  <ClubIcon className="h-8 w-8 text-white" />
                </div>
              )}
              <div>
                <h3 className="text-2xl font-bold">{siteTitle}</h3>
                <p className="text-slate-300 text-sm">{siteTagline}</p>
              </div>
            </div>
            <p className="text-slate-300 mb-6 leading-relaxed">
              {getContentSection('homepage', 'about', 'subtitle') || 'Welcome to our club! Edit this description in Section Content Management.'}
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              {phoneInfo && (
                <div className="flex items-center text-slate-300">
                  <Phone className="h-4 w-4 mr-3 text-teal-400" />
                  <span>{phoneInfo.value}</span>
                </div>
              )}
              {emailInfo && (
                <div className="flex items-center text-slate-300">
                  <Mail className="h-4 w-4 mr-3 text-teal-400" />
                  <span>{emailInfo.value}</span>
                </div>
              )}
              {addressInfo && (
                <div className="flex items-start text-slate-300">
                  <MapPin className="h-4 w-4 mr-3 mt-1 text-teal-400 flex-shrink-0" />
                  <span>{addressInfo.value}</span>
                </div>
              )}
              <div className="flex items-center text-slate-300">
                <Clock className="h-4 w-4 mr-3 text-teal-400" />
                <span>{contactHours}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">
              {quickLinks?.title || 'Quick Links'}
            </h4>
            <ul className="space-y-3">
              {(quickLinks?.items || fallbackQuickLinks).map((link: any, index: number) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-slate-300 hover:text-teal-400 transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-2 h-2 bg-teal-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">
              {services?.title || 'Our Services'}
            </h4>
            <ul className="space-y-3">
              {(services?.items || fallbackServices).map((service: any, index: number) => (
                <li key={index}>
                  <a 
                    href={service.href}
                    className="text-slate-300 hover:text-teal-400 transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-2 h-2 bg-teal-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h5 className="text-sm font-semibold mb-4 text-white">Follow Us</h5>
            <div className="flex space-x-3">
              {(socialLinks?.items || fallbackSocialLinks).map((social: any, index: number) => {
                const IconComponent = iconMap[social.icon as keyof typeof iconMap] || Facebook;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.name}
                    className="bg-slate-700 hover:bg-teal-600 p-2 rounded-lg transition-colors duration-300 group"
                  >
                    <IconComponent className="h-5 w-5 text-slate-300 group-hover:text-white" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center text-slate-300 text-sm mb-4 md:mb-0">
              <span>© {currentYear} {siteTitle}. All rights reserved.</span>
            </div>
            <div className="flex items-center text-slate-300 text-sm">
              <span>Made with</span>
              <Heart className="h-4 w-4 mx-1 text-red-400" />
              <span>for our community</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
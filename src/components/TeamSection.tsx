import React from 'react';
import { Mail, Phone, BookOpen, Heart, Users, Award } from 'lucide-react';
import { useContentData } from '../hooks/useContentData';

// Icon mapping for dynamic icons
const iconMap = {
  BookOpen,
  Heart,
  Users,
  Award,
  Mail,
  Phone
};

const TeamSection: React.FC = () => {
  const { teamMembers, getContentSection, isLoading } = useContentData();

  // Fallback data if database is empty
  const fallbackMembers = [
    {
      id: '1',
      name: "Jordan Smith",
      role: "Head Coach",
      image_url: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      bio: "Leading our club's training and development programs for over 10 years. Specializes in team building and athletic performance.",
      email: "coach@sportsclub.org",
      phone: "(555) 123-4567",
      icon_name: "Award",
      specialties: ["Team Building", "Athletic Performance", "Personal Training"]
    },
    {
      id: '2',
      name: "Taylor Lee",
      role: "Community Coordinator",
      image_url: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      bio: "Organizes club events and outreach programs. Passionate about creating a welcoming environment for all members.",
      email: "taylor@sportsclub.org",
      phone: "(555) 987-6543",
      icon_name: "Users",
      specialties: ["Event Planning", "Community Engagement", "Outreach"]
    }
  ];

  const members = teamMembers.length > 0 ? teamMembers : fallbackMembers;

  // Get dynamic content or fallback
  const sectionTitle = getContentSection('homepage', 'team', 'main_title') || 'Meet Our Team';
  const sectionSubtitle = getContentSection('homepage', 'team', 'subtitle') || 'Our dedicated coaches and staff work tirelessly to support our members and foster a vibrant club community.';

  if (isLoading) {
    return (
      <section id="team" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading team information...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="team" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {sectionTitle}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {sectionSubtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {members.map((member) => {
            const IconComponent = iconMap[member.icon_name as keyof typeof iconMap] || BookOpen;
            return (
              <div 
                key={member.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group hover:scale-105"
              >
                <div className="relative">
                  <img 
                    src={member.image_url} 
                    alt={member.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2">
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-teal-600 font-semibold mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {member.bio}
                  </p>

                  {member.specialties && member.specialties.length > 0 && (
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Specialties:</h4>
                      <div className="flex flex-wrap gap-1">
                        {member.specialties.map((specialty, index) => (
                          <span 
                            key={index}
                            className="bg-teal-100 text-teal-700 text-xs px-2 py-1 rounded-full"
                          >
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col space-y-2 pt-4 border-t border-gray-100">
                    {member.email && (
                      <a 
                        href={`mailto:${member.email}`}
                        className="flex items-center text-gray-600 hover:text-teal-600 transition-colors text-sm"
                      >
                        <Mail className="h-4 w-4 mr-2" />
                        {member.email}
                      </a>
                    )}
                    {member.phone && (
                      <a 
                        href={`tel:${member.phone}`}
                        className="flex items-center text-gray-600 hover:text-teal-600 transition-colors text-sm"
                      >
                        <Phone className="h-4 w-4 mr-2" />
                        {member.phone}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
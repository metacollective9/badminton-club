import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from './components/Header';
import ClassSchedule from './ClassSchedule';
import HeroSlider from './components/HeroSlider';
import TeamSection from './components/TeamSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import EventModal from './components/EventModal';
import { useContentData } from './hooks/useContentData';
import { usePageSections } from './hooks/usePageSections';

const HomePage: React.FC = () => {
  const { aboutCards, events, getContentSection, isLoading } = useContentData();
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [expandedEventId, setExpandedEventId] = useState<string | null>(null);
  const eventsLoading = isLoading;
  
  const { sections: pageSections, isLoading: sectionsLoading } = usePageSections('homepage');

  // Get dynamic content or fallback
  const aboutTitle = getContentSection('homepage', 'about', 'main_title') || 'About Our Sports Club';
  const aboutSubtitle = getContentSection('homepage', 'about', 'subtitle') || 'Welcome to our club! Edit this description in Section Content Management.';
  const eventsTitle = getContentSection('homepage', 'events', 'main_title') || 'Upcoming Club Events';
  const eventsSubtitle = getContentSection('homepage', 'events', 'subtitle') || 'Join us for these upcoming sports events and activities';

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const handleEventClick = (event: any) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  // Use events from CMS - show only latest 3 on homepage
  const allEvents = events;
  const latestEvents = allEvents.slice(0, 3);

  // Section components mapping
  const sectionComponents = {
    'hero': (
      <section id="home">
        <HeroSlider />
      </section>
    ),
    'class-schedule': (
      <section id="class-schedule" className="py-20 bg-gradient-to-br from-slate-100 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Today's Classes & Sessions
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Stay active with our daily classes and training sessions. Times are updated for our local club.
            </p>
          </div>
          <ClassSchedule />
        </div>
      </section>
    ),
    'about': (
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              {aboutTitle}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {aboutSubtitle}
            </p>
          </div>
          
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading...</p>
            </div>
          ) : aboutCards.length === 0 ? (
            <div className="text-center py-12 text-gray-400">No about cards found. Add some in the CMS.</div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {aboutCards.map((card) => (
                <div 
                  key={card.id} 
                  className={`text-center p-8 bg-gradient-to-br from-${card.gradient_from} to-${card.gradient_to} rounded-2xl hover:shadow-lg transition-all duration-300`}
                >
                  <div className={`bg-${card.icon_bg_color} rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6`}>
                    {'image_url' in card && card.image_url ? (
                      <img src={card.image_url} alt="Card visual" className="h-20 w-20 rounded-full object-cover" />
                    ) : (
                      <span className="text-4xl">{card.icon_emoji}</span>
                    )}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{card.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{card.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    ),
    'events': (
      <section id="events" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              {eventsTitle}
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {eventsSubtitle}
            </p>
          </div>
          
          {eventsLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading events...</p>
            </div>
          ) : latestEvents.length === 0 ? (
            <div className="text-center py-12 text-gray-400">No events found. Add some in the CMS.</div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {latestEvents.map((event) => {
                const isExpanded = expandedEventId === event.id;
                return (
                  <div 
                    key={event.id} 
                    className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 group hover:scale-105"
                  >
                    <div className="bg-gradient-to-r from-teal-600 to-blue-600 p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2">
                          <Calendar className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex items-center text-white/80 text-sm">
                          <Users className="h-4 w-4 mr-1" />
                          {event.attendees} attending
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-amber-200 transition-colors">
                        {event.title}
                      </h3>
                      <div className="flex items-center text-white/90 text-sm mb-2">
                        <Clock className="h-4 w-4 mr-2" />
                        {event.time}
                      </div>
                      <div className="flex items-center text-white/90 text-sm">
                        <MapPin className="h-4 w-4 mr-2" />
                        {event.location}
                      </div>
                    </div>
                    <div className="p-6">
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {event.description}
                      </p>
                      {isExpanded && (
                        <div className="mb-4 animate-fade-in">
                          <p className="text-gray-700 mb-2"><span className="font-semibold">Details:</span> {event.full_description}</p>
                          {event.requirements && event.requirements.length > 0 && (
                            <ul className="list-disc list-inside text-gray-600 mb-2">
                              {event.requirements.map((req: string, idx: number) => (
                                <li key={idx}>{req}</li>
                              ))}
                            </ul>
                          )}
                          <p className="text-gray-600 text-sm mb-1"><span className="font-semibold">Contact:</span> {event.contact}</p>
                        </div>
                      )}
                      <div className="flex justify-between items-center">
                        <p className="text-sm font-medium text-teal-700">
                          {formatDate(event.date)}
                        </p>
                        <button
                          className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors min-w-[44px] min-h-[44px]"
                          onClick={() => setExpandedEventId(isExpanded ? null : event.id)}
                          aria-expanded={isExpanded}
                          aria-controls={`event-details-${event.id}`}
                        >
                          {isExpanded ? 'Hide Details' : 'Learn More'}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          
          {allEvents.length > 3 && (
            <div className="text-center mt-12">
              <Link 
                to="/events"
                className="inline-flex items-center bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                View All Events
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          )}
        </div>
      </section>
    ),
    'team': <TeamSection />,
    'contact': <ContactSection />
  };

  // Render sections based on page sections configuration
  const renderSections = () => {
    if (sectionsLoading || pageSections.length === 0) {
      // Fallback to default order if sections are loading or not configured
      return (
        <>
          {sectionComponents['hero']}
          {sectionComponents['class-schedule']}
          {sectionComponents['about']}
          {sectionComponents['events']}
          {sectionComponents['team']}
          {sectionComponents['contact']}
        </>
      );
    }

    // Render sections in the order specified by page_sections
    return pageSections
      .filter(section => section.is_active)
      .map(section => sectionComponents[section.section_type as keyof typeof sectionComponents])
      .filter(Boolean);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <Header />

      {/* Dynamic Sections */}
      {renderSections()}

      {/* Footer */}
      <Footer />

      {/* Event Modal */}
      <EventModal 
        event={selectedEvent}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </div>
  );
};

export default HomePage;
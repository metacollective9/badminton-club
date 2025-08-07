import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, Users, ArrowLeft, Tag } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import EventModal from './components/EventModal';
import { useContentData } from './hooks/useContentData';

const AllEventsPage: React.FC = () => {
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = React.useState("All");

  // Use unified content data hook
  const { events, isLoading } = useContentData();

  // Fallback events data (for empty state)
  const fallbackEvents = [
    {
      id: 1,
      title: "Yoga Class",
      date: "2025-01-10",
      time: "9:00 AM",
      location: "Main Studio",
      description: "Join us for a relaxing yoga session led by our certified instructor.",
      full_description: "Start your day with a rejuvenating yoga class suitable for all levels. Bring your own mat and water bottle.",
      attendees: 30,
      category: "Fitness",
      image_url: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=500&q=80",
      requirements: ["Arrive 10 minutes early", "Bring your own mat"],
      contact: "For more information, contact info@sportsclub.org"
    },
    {
      id: 2,
      title: "Community Potluck",
      date: "2025-01-18",
      time: "6:30 PM",
      location: "Main Hall",
      description: "Bring a dish to share and enjoy a meal with fellow club members.",
      full_description: "Our community potluck is a great way to meet other members and enjoy a variety of homemade dishes. Families welcome!",
      attendees: 100,
      category: "Community",
      image_url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=80",
      requirements: ["RSVP required", "Label your dish for allergies"],
      contact: "Contact events@sportsclub.org for details."
    },
    {
      id: 3,
      title: "Sports Nutrition Workshop",
      date: "2025-01-20",
      time: "2:00 PM",
      location: "Conference Room",
      description: "Learn about healthy eating for athletes and active lifestyles.",
      full_description: "This workshop covers the basics of sports nutrition, meal planning, and hydration for optimal performance.",
      attendees: 40,
      category: "Education",
      image_url: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=500&q=80",
      requirements: ["Notebook and pen recommended"],
      contact: "Workshop materials provided - info@sportsclub.org"
    }
  ];

  // Use events from content data, fallback if empty
  const allEvents = events && events.length > 0 ? events : fallbackEvents;

  // Map events to the shape expected by EventModal and the UI
  const mappedEvents = allEvents.map(event => ({
    id: event.id,
    title: event.title,
    date: event.date,
    time: event.time,
    location: event.location,
    description: event.description,
    attendees: event.attendees || 0,
    category: event.category,
    image: event.image_url || "https://images.unsplash.com/photo-1564769625905-50e93615e769?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    fullDescription: event.full_description || event.description,
    requirements: event.requirements || [],
    contact: event.contact || "For more information, contact us at info@sportsclub.org"
  }));

  const categories = [
    ...Array.from(new Set(mappedEvents.map(e => e.category))).filter(Boolean),
  ];
  if (!categories.includes('All')) categories.unshift('All');

  const filteredEvents = selectedCategory === "All"
    ? mappedEvents
    : mappedEvents.filter(event => event.category === selectedCategory);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      Fitness: 'bg-green-100 text-green-800',
      Education: 'bg-blue-100 text-blue-800',
      Community: 'bg-orange-100 text-orange-800'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const handleEventClick = (event: any) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <Header />
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading events...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />
      
      {/* Page Header */}
      <section className="py-20 bg-gradient-to-r from-teal-700 to-blue-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-6">
            <button 
              onClick={() => window.history.back()}
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-2 rounded-lg transition-all duration-300 mr-4"
            >
              <ArrowLeft className="h-6 w-6" />
            </button>
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
                All Events
              </h1>
              <p className="text-xl text-blue-100 max-w-2xl">
                Discover all our upcoming community gatherings, educational programs, and sports activities
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-teal-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event) => (
              <div 
                key={event.id} 
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group hover:scale-105 cursor-pointer"
                onClick={() => handleEventClick(event)}
              >
                <div className="relative">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(event.category)}`}>
                      <Tag className="h-3 w-3 inline mr-1" />
                      {event.category}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-2">
                    <div className="flex items-center text-gray-600 text-sm">
                      <Users className="h-4 w-4 mr-1" />
                      {event.attendees}
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-teal-600 transition-colors">
                    {event.title}
                  </h3>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-gray-600 text-sm">
                      <Calendar className="h-4 w-4 mr-2 text-teal-600" />
                      {formatDate(event.date)}
                    </div>
                    <div className="flex items-center text-gray-600 text-sm">
                      <Clock className="h-4 w-4 mr-2 text-teal-600" />
                      {event.time}
                    </div>
                    <div className="flex items-center text-gray-600 text-sm">
                      <MapPin className="h-4 w-4 mr-2 text-teal-600" />
                      {event.location}
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {event.description}
                  </p>

                  <button className="w-full bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredEvents.length === 0 && (
            <div className="text-center py-16">
              <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No events found</h3>
              <p className="text-gray-500">Try selecting a different category</p>
            </div>
          )}
        </div>
      </section>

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

export default AllEventsPage;
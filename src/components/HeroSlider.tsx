import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Building2, Heart, Users } from 'lucide-react';
import { useContentData } from '../hooks/useContentData';

// Icon mapping for dynamic icons
const iconMap = {
  Building2,
  Heart,
  Users
};

const HeroSlider: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { heroSlides, isLoading } = useContentData();

  // Fallback slides if database is empty or loading
  const fallbackSlides = [
    {
      id: '1',
      image_url: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=2070&q=80',
      title: 'Welcome to Our',
      subtitle: 'Sports Club',
      description: 'Join us for fitness, fun, and community. Discover classes, events, and programs for all ages and abilities.',
      icon_name: 'Building2',
      primary_button_text: 'Join the Club',
      primary_button_action: 'contact',
      secondary_button_text: 'Learn More',
      secondary_button_action: 'about'
    }
  ];

  const slides = heroSlides.length > 0 ? heroSlides : fallbackSlides;

  const scrollToSection = (sectionId: string) => {
    if (sectionId.startsWith('/')) {
      window.location.href = sectionId;
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Auto-advance slides
  useEffect(() => {
    if (slides.length <= 1) return;
    
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  if (isLoading) {
    return (
      <section className="relative h-screen overflow-hidden bg-gradient-to-r from-teal-700 to-blue-700 flex items-center justify-center">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p>Loading...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Slides */}
      <div className="relative h-full">
        {slides.map((slide, index) => {
          const IconComponent = iconMap[slide.icon_name as keyof typeof iconMap] || Building2;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                index === currentSlide 
                  ? 'opacity-100 scale-100' 
                  : 'opacity-0 scale-105'
              }`}
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${slide.image_url})` }}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
              
              {/* Content */}
              <div className="relative h-full flex items-center">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                  <div className="max-w-3xl">
                    <div className="flex items-center mb-8">
                      <div className="bg-white/10 backdrop-blur-sm rounded-full p-4 border border-white/20 mr-6">
                        <IconComponent className="h-12 w-12 text-amber-300" />
                      </div>
                      <div className="h-px bg-gradient-to-r from-amber-300 to-transparent flex-1" />
                    </div>
                    
                    <h1 className="text-4xl lg:text-7xl font-bold mb-6 leading-tight text-white">
                      {slide.title}
                      <span className="block text-amber-300 text-3xl lg:text-6xl mt-2">
                        {slide.subtitle}
                      </span>
                    </h1>
                    
                    <p className="text-xl lg:text-2xl mb-10 text-blue-100 leading-relaxed max-w-2xl">
                      {slide.description}
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4">
                      <button 
                        onClick={() => scrollToSection(slide.primary_button_action)}
                        className="bg-amber-500 hover:bg-amber-400 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                      >
                        {slide.primary_button_text}
                      </button>
                      <button 
                        onClick={() => scrollToSection(slide.secondary_button_action)}
                        className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 border border-white/30"
                      >
                        {slide.secondary_button_text}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation Arrows - Only show if multiple slides */}
      {slides.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-3 rounded-full transition-all duration-300 border border-white/20 group"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-6 w-6 group-hover:scale-110 transition-transform" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-3 rounded-full transition-all duration-300 border border-white/20 group"
            aria-label="Next slide"
          >
            <ChevronRight className="h-6 w-6 group-hover:scale-110 transition-transform" />
          </button>

          {/* Slide Indicators */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'bg-amber-400 scale-125'
                    : 'bg-white/40 hover:bg-white/60'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 right-8 text-white/60 animate-bounce">
        <div className="flex flex-col items-center">
          <span className="text-sm mb-2">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/60 to-transparent" />
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-50 to-transparent" />
    </section>
  );
};

export default HeroSlider;
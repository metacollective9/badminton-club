import React, { useState } from 'react';
import { Dumbbell, Activity, HeartPulse, Clock, Info, Calendar } from 'lucide-react';
import { useContentData } from './hooks/useContentData';

const ClassSchedule: React.FC = () => {
  const { classSchedule, isLoading } = useContentData();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Get today's classes or use fallback
  const today = new Date().toISOString().split('T')[0];
  const todaysClasses = classSchedule?.find((cs: any) => cs.date === today);

  // Fallback class schedule data
  const fallbackClasses = [
    {
      name: 'Morning Yoga',
      time: '7:00 AM',
      icon: Activity,
      color: 'from-green-400 to-blue-400',
      description: 'Start your day with a relaxing yoga session.'
    },
    {
      name: 'HIIT Training',
      time: '9:00 AM',
      icon: Dumbbell,
      color: 'from-yellow-400 to-orange-500',
      description: 'High-intensity interval training for all levels.'
    },
    {
      name: 'Cardio Blast',
      time: '5:00 PM',
      icon: HeartPulse,
      color: 'from-orange-400 to-red-500',
      description: 'Boost your heart health with this cardio session.'
    },
    {
      name: 'Evening Stretch',
      time: '6:30 PM',
      icon: Activity,
      color: 'from-blue-500 to-purple-600',
      description: 'Wind down with a full-body stretch.'
    }
  ];

  // Use CMS data if available, otherwise use fallback
  const classesToDisplay = todaysClasses ? [
    {
      name: 'Morning Yoga',
      time: todaysClasses.morning_yoga,
      icon: Activity,
      color: 'from-green-400 to-blue-400',
      description: 'Start your day with a relaxing yoga session.'
    },
    {
      name: 'HIIT Training',
      time: todaysClasses.hiit,
      icon: Dumbbell,
      color: 'from-yellow-400 to-orange-500',
      description: 'High-intensity interval training for all levels.'
    },
    {
      name: 'Cardio Blast',
      time: todaysClasses.cardio,
      icon: HeartPulse,
      color: 'from-orange-400 to-red-500',
      description: 'Boost your heart health with this cardio session.'
    },
    {
      name: 'Evening Stretch',
      time: todaysClasses.evening_stretch,
      icon: Activity,
      color: 'from-blue-500 to-purple-600',
      description: 'Wind down with a full-body stretch.'
    }
  ] : fallbackClasses;

  const getCurrentDate = () => {
    const today = new Date();
    return today.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const accentColor = 'text-blue-700';
  const cardBorder = 'border-slate-200';
  const cardBg = 'bg-neutral-50';
  const iconColor = 'text-blue-700';
  const currentBorder = 'border-2 border-blue-600';
  const currentBadge = 'bg-blue-600 text-white';

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-neutral-100 rounded-3xl shadow-xl overflow-hidden border border-slate-200">
          <div className="bg-slate-900 p-8 text-white">
            <div className="animate-pulse">
              <div className="h-8 bg-slate-700 rounded w-64 mb-2"></div>
              <div className="h-6 bg-slate-700 rounded w-48"></div>
            </div>
          </div>
          <div className="p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, index) => (
                <div key={index} className="animate-pulse">
                  <div className="bg-gray-300 rounded-2xl h-60"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="max-w-4xl mx-auto">
        <div className="bg-neutral-100 rounded-3xl shadow-xl overflow-hidden border border-slate-200">
          <div className="bg-slate-900 p-8 text-white relative">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-3xl font-serif font-bold mb-1 tracking-tight">Today's Class Schedule</h3>
                <p className="text-slate-300 text-lg font-light">{getCurrentDate()}</p>
              </div>
              <div className="bg-slate-800 rounded-full p-4 shadow-lg">
                <Clock className="h-10 w-10 text-blue-600" />
              </div>
            </div>
            <div className="absolute left-0 right-0 bottom-0 h-px bg-gradient-to-r from-slate-700 via-slate-400 to-slate-700" />
          </div>
          <div className="p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {classesToDisplay.map((cls, index) => {
                const IconComponent = cls.icon;
                return (
                  <div
                    key={cls.name}
                    className={`relative flex flex-col items-center text-center rounded-2xl p-6 transition-all duration-300 shadow-sm ${cardBg} ${cardBorder}`}
                    style={{ minHeight: 240 }}
                  >
                    <div className={`mb-4 rounded-full p-4 bg-gradient-to-br ${cls.color}`}>
                      <IconComponent className="h-10 w-10 text-white" />
                    </div>
                    <h4 className="text-xl font-bold mb-2">{cls.name}</h4>
                    <p className="text-lg font-semibold mb-1 {accentColor}">{cls.time}</p>
                    <p className="text-gray-500 text-sm mb-2">{cls.description}</p>
                  </div>
                );
              })}
            </div>
            <div className="flex justify-center mt-8">
              <a
                href="/class-schedule"
                className="bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-lg"
              >
                View Full Class Schedule
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ClassSchedule; 
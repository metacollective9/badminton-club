// This is the ORIGINAL database implementation - UNCHANGED
// Renamed from useContentData.ts to preserve existing functionality

import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image_url: string;
  primary_button_text: string;
  primary_button_action: string;
  secondary_button_text: string;
  secondary_button_action: string;
  icon_name: string;
  sort_order: number;
  is_active: boolean;
}

interface AboutCard {
  id: string;
  title: string;
  description: string;
  icon_emoji: string;
  icon_name?: string;
  gradient_from: string;
  gradient_to: string;
  icon_bg_color: string;
  sort_order: number;
  is_active: boolean;
}

interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image_url: string;
  email: string;
  phone: string;
  icon_name: string;
  specialties: string[];
  sort_order: number;
  is_active: boolean;
}

interface ContactInfo {
  id: string;
  key: string;
  title: string;
  value: string;
  link: string;
  icon_name: string;
  description: string;
  additional_data?: any;
  sort_order: number;
  is_active: boolean;
}

interface FooterContent {
  id: string;
  section: string;
  title: string;
  items: any;
  sort_order: number;
  is_active: boolean;
}

interface NavigationItem {
  id: string;
  name: string;
  href: string;
  icon_name?: string;
  is_external: boolean;
  requires_auth: boolean;
  admin_only: boolean;
  sort_order: number;
  is_active: boolean;
}

interface SiteSetting {
  id: string;
  key: string;
  value: string;
  data_type: string;
  category: string;
  description: string;
  is_active: boolean;
}

interface ContentSection {
  id: string;
  page: string;
  section: string;
  key: string;
  title: string;
  content: string;
  metadata?: any;
  sort_order: number;
  is_active: boolean;
}

interface Event {
  id: string;
  title: string;
  description: string;
  full_description?: string;
  date: string;
  time: string;
  location: string;
  category: string;
  image_url?: string;
  attendees?: number;
  requirements?: string[];
  contact?: string;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

interface ClassScheduleEntry {
  id: string;
  date: string;
  morning_yoga: string;
  hiit: string;
  cardio: string;
  evening_stretch: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export const useContentDataDatabase = () => {
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>([]);
  const [aboutCards, setAboutCards] = useState<AboutCard[]>([]);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [contactInfo, setContactInfo] = useState<ContactInfo[]>([]);
  const [footerContent, setFooterContent] = useState<FooterContent[]>([]);
  const [navigationItems, setNavigationItems] = useState<NavigationItem[]>([]);
  const [siteSettings, setSiteSettings] = useState<SiteSetting[]>([]);
  const [contentSections, setContentSections] = useState<ContentSection[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [classSchedule, setClassSchedule] = useState<ClassScheduleEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all content data
  const fetchContentData = async () => {
    try {
      setIsLoading(true);
      setError(null);

      console.log('Fetching content data from Supabase...');

      // Fetch all content types in parallel
      const [
        heroSlidesResult,
        aboutCardsResult,
        teamMembersResult,
        contactInfoResult,
        footerContentResult,
        navigationItemsResult,
        siteSettingsResult,
        contentSectionsResult,
        eventsResult,
        classScheduleResult
      ] = await Promise.all([
        supabase.from('hero_slides').select('*').eq('is_active', true).order('sort_order'),
        supabase.from('about_cards').select('*').eq('is_active', true).order('sort_order'),
        supabase.from('team_members').select('*').eq('is_active', true).order('sort_order'),
        supabase.from('contact_info').select('*').eq('is_active', true).order('sort_order'),
        supabase.from('footer_content').select('*').eq('is_active', true).order('sort_order'),
        supabase.from('navigation_items').select('*').eq('is_active', true).order('sort_order'),
        supabase.from('site_settings').select('*').eq('is_active', true),
        supabase.from('content_sections').select('*').eq('is_active', true).order('sort_order'),
        supabase.from('events').select('*').eq('is_active', true).order('date', { ascending: false }),
        supabase.from('class_schedule').select('*').eq('is_active', true).order('date')
      ]);

      // Check for errors and log results
      const results = [
        { name: 'hero_slides', result: heroSlidesResult },
        { name: 'about_cards', result: aboutCardsResult },
        { name: 'team_members', result: teamMembersResult },
        { name: 'contact_info', result: contactInfoResult },
        { name: 'footer_content', result: footerContentResult },
        { name: 'navigation_items', result: navigationItemsResult },
        { name: 'site_settings', result: siteSettingsResult },
        { name: 'content_sections', result: contentSectionsResult },
        { name: 'events', result: eventsResult },
        { name: 'class_schedule', result: classScheduleResult }
      ];

      for (const { name, result } of results) {
        if (result.error) {
          console.error(`Error fetching ${name}:`, result.error);
          // Don't throw error, just log it and continue with empty data
        }
        console.log(`Fetched ${name}:`, result.data?.length || 0, 'items');
      }

      // Set data
      setHeroSlides(heroSlidesResult.data || []);
      setAboutCards(aboutCardsResult.data || []);
      setTeamMembers(teamMembersResult.data || []);
      setContactInfo(contactInfoResult.data || []);
      setFooterContent(footerContentResult.data || []);
      setNavigationItems(navigationItemsResult.data || []);
      setSiteSettings(siteSettingsResult.data || []);
      setContentSections(contentSectionsResult.data || []);
      setEvents(eventsResult.data || []);
      setClassSchedule(classScheduleResult.data || []);

      console.log('Content data fetched successfully');

    } catch (err) {
      console.error('Error fetching content data:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch content data');
    } finally {
      setIsLoading(false);
    }
  };

  // Update functions for each content type
  const updateHeroSlide = async (id: string, data: Partial<HeroSlide>) => {
    try {
      console.log('Updating hero slide:', id, data);
      
      const { error } = await supabase
        .from('hero_slides')
        .update({ ...data, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (error) throw error;
      
      await fetchContentData(); // Refresh data
      return true;
    } catch (err) {
      console.error('Error updating hero slide:', err);
      setError(err instanceof Error ? err.message : 'Failed to update hero slide');
      return false;
    }
  };

  const createHeroSlide = async (data: Omit<HeroSlide, 'id'>) => {
    try {
      console.log('Creating hero slide:', data);
      
      // Remove any id field and let the database generate it
      const { id, ...dataWithoutId } = data as any;
      
      const { error } = await supabase
        .from('hero_slides')
        .insert([dataWithoutId]);

      if (error) throw error;
      
      await fetchContentData(); // Refresh data
      return true;
    } catch (err) {
      console.error('Error creating hero slide:', err);
      setError(err instanceof Error ? err.message : 'Failed to create hero slide');
      return false;
    }
  };

  const updateAboutCard = async (id: string, data: Partial<AboutCard>) => {
    try {
      console.log('Updating about card:', id, data);
      
      const { error } = await supabase
        .from('about_cards')
        .update({ ...data, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (error) throw error;
      
      await fetchContentData(); // Refresh data
      return true;
    } catch (err) {
      console.error('Error updating about card:', err);
      setError(err instanceof Error ? err.message : 'Failed to update about card');
      return false;
    }
  };

  const createAboutCard = async (data: Omit<AboutCard, 'id'>) => {
    try {
      console.log('Creating about card:', data);
      
      // Remove any id field and let the database generate it
      const { id, ...dataWithoutId } = data as any;
      
      const { error } = await supabase
        .from('about_cards')
        .insert([dataWithoutId]);

      if (error) throw error;
      
      await fetchContentData(); // Refresh data
      return true;
    } catch (err) {
      console.error('Error creating about card:', err);
      setError(err instanceof Error ? err.message : 'Failed to create about card');
      return false;
    }
  };

  const deleteAboutCard = async (id: string) => {
    try {
      console.log('Deleting about card:', id);
      const { error } = await supabase
        .from('about_cards')
        .delete()
        .eq('id', id);
      if (error) throw error;
      await fetchContentData(); // Refresh data
      return true;
    } catch (err) {
      console.error('Error deleting about card:', err);
      setError(err instanceof Error ? err.message : 'Failed to delete about card');
      return false;
    }
  };

  const updateTeamMember = async (id: string, data: Partial<TeamMember>) => {
    try {
      console.log('Updating team member:', id, data);
      
      const { error } = await supabase
        .from('team_members')
        .update({ ...data, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (error) throw error;
      
      await fetchContentData(); // Refresh data
      return true;
    } catch (err) {
      console.error('Error updating team member:', err);
      setError(err instanceof Error ? err.message : 'Failed to update team member');
      return false;
    }
  };

  const createTeamMember = async (data: Omit<TeamMember, 'id'>) => {
    try {
      console.log('Creating team member:', data);
      
      // Remove any id field and let the database generate it
      const { id, ...dataWithoutId } = data as any;
      
      const { error } = await supabase
        .from('team_members')
        .insert([dataWithoutId]);

      if (error) throw error;
      
      await fetchContentData(); // Refresh data
      return true;
    } catch (err) {
      console.error('Error creating team member:', err);
      setError(err instanceof Error ? err.message : 'Failed to create team member');
      return false;
    }
  };

  const deleteTeamMember = async (id: string) => {
    try {
      console.log('Deleting team member:', id);
      const { error } = await supabase
        .from('team_members')
        .delete()
        .eq('id', id);
      if (error) throw error;
      await fetchContentData(); // Refresh data
      return true;
    } catch (err) {
      console.error('Error deleting team member:', err);
      setError(err instanceof Error ? err.message : 'Failed to delete team member');
      return false;
    }
  };

  const updateContactInfo = async (id: string, data: Partial<ContactInfo>) => {
    try {
      console.log('Updating contact info:', id, data);
      
      const { error } = await supabase
        .from('contact_info')
        .update({ ...data, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (error) throw error;
      
      await fetchContentData(); // Refresh data
      return true;
    } catch (err) {
      console.error('Error updating contact info:', err);
      setError(err instanceof Error ? err.message : 'Failed to update contact info');
      return false;
    }
  };

  const createContactInfo = async (data: Omit<ContactInfo, 'id'>) => {
    try {
      console.log('Creating contact info:', data);
      
      // Remove any id field and let the database generate it
      const { id, ...dataWithoutId } = data as any;
      
      const { error } = await supabase
        .from('contact_info')
        .insert([dataWithoutId]);

      if (error) throw error;
      
      await fetchContentData(); // Refresh data
      return true;
    } catch (err) {
      console.error('Error creating contact info:', err);
      setError(err instanceof Error ? err.message : 'Failed to create contact info');
      return false;
    }
  };

  const deleteContactInfo = async (id: string) => {
    try {
      console.log('Deleting contact info:', id);
      const { error } = await supabase
        .from('contact_info')
        .delete()
        .eq('id', id);
      if (error) throw error;
      await fetchContentData(); // Refresh data
      return true;
    } catch (err) {
      console.error('Error deleting contact info:', err);
      setError(err instanceof Error ? err.message : 'Failed to delete contact info');
      return false;
    }
  };

  const updateFooterContent = async (id: string, data: Partial<FooterContent>) => {
    try {
      console.log('Updating footer content:', id, data);
      
      const { error } = await supabase
        .from('footer_content')
        .update({ ...data, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (error) throw error;
      
      await fetchContentData(); // Refresh data
      return true;
    } catch (err) {
      console.error('Error updating footer content:', err);
      setError(err instanceof Error ? err.message : 'Failed to update footer content');
      return false;
    }
  };

  const createFooterContent = async (data: Omit<FooterContent, 'id'>) => {
    try {
      console.log('Creating footer content:', data);
      
      // Remove any id field and let the database generate it
      const { id, ...dataWithoutId } = data as any;
      
      const { error } = await supabase
        .from('footer_content')
        .insert([dataWithoutId]);

      if (error) throw error;
      
      await fetchContentData(); // Refresh data
      return true;
    } catch (err) {
      console.error('Error creating footer content:', err);
      setError(err instanceof Error ? err.message : 'Failed to create footer content');
      return false;
    }
  };

  const updateNavigationItem = async (id: string, data: Partial<NavigationItem>) => {
    try {
      console.log('Updating navigation item:', id, data);
      
      const { error } = await supabase
        .from('navigation_items')
        .update({ ...data, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (error) throw error;
      
      await fetchContentData(); // Refresh data
      return true;
    } catch (err) {
      console.error('Error updating navigation item:', err);
      setError(err instanceof Error ? err.message : 'Failed to update navigation item');
      return false;
    }
  };

  const createNavigationItem = async (data: Omit<NavigationItem, 'id'>) => {
    try {
      console.log('Creating navigation item:', data);
      
      // Remove any id field and let the database generate it
      const { id, ...dataWithoutId } = data as any;
      
      const { error } = await supabase
        .from('navigation_items')
        .insert([dataWithoutId]);

      if (error) throw error;
      
      await fetchContentData(); // Refresh data
      return true;
    } catch (err) {
      console.error('Error creating navigation item:', err);
      setError(err instanceof Error ? err.message : 'Failed to create navigation item');
      return false;
    }
  };

  const deleteNavigationItem = async (id: string) => {
    try {
      console.log('Deleting navigation item:', id);
      
      const { error } = await supabase
        .from('navigation_items')
        .delete()
        .eq('id', id);

      if (error) throw error;
      
      await fetchContentData(); // Refresh data
      return true;
    } catch (err) {
      console.error('Error deleting navigation item:', err);
      setError(err instanceof Error ? err.message : 'Failed to delete navigation item');
      return false;
    }
  };

  const updateContentSection = async (id: string, data: Partial<ContentSection>) => {
    try {
      console.log('Updating content section:', id, data);
      
      const { error } = await supabase
        .from('content_sections')
        .update({ ...data, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (error) throw error;
      
      await fetchContentData(); // Refresh data
      return true;
    } catch (err) {
      console.error('Error updating content section:', err);
      setError(err instanceof Error ? err.message : 'Failed to update content section');
      return false;
    }
  };

  const updateSiteSetting = async (key: string, value: string) => {
    try {
      console.log('Updating site setting:', key, value);
      
      const { error } = await supabase
        .from('site_settings')
        .upsert({ 
          key, 
          value, 
          is_active: true,
          updated_at: new Date().toISOString()
        }, { 
          onConflict: 'key' 
        });

      if (error) throw error;
      
      await fetchContentData(); // Refresh data
      return true;
    } catch (err) {
      console.error('Error updating site setting:', err);
      setError(err instanceof Error ? err.message : 'Failed to update site setting');
      return false;
    }
  };

  // Update all fields of a site setting by key
  const updateSiteSettingFull = async (
    key: string,
    value: string,
    data_type: string,
    category: string,
    description: string
  ) => {
    try {
      const { error } = await supabase
        .from('site_settings')
        .upsert({
          key,
          value,
          data_type,
          category,
          description,
          is_active: true,
          updated_at: new Date().toISOString()
        }, { onConflict: 'key' });
      if (error) throw error;
      await fetchContentData();
      return true;
    } catch (err) {
      console.error('Error updating site setting (full):', err);
      setError(err instanceof Error ? err.message : 'Failed to update site setting');
      return false;
    }
  };

  // Events functions
  const updateEvent = async (id: string, data: Partial<Event>) => {
    try {
      console.log('Updating event:', id, data);
      
      const { error } = await supabase
        .from('events')
        .update({ ...data, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (error) throw error;
      
      await fetchContentData(); // Refresh data
      return true;
    } catch (err) {
      console.error('Error updating event:', err);
      setError(err instanceof Error ? err.message : 'Failed to update event');
      return false;
    }
  };

  const createEvent = async (data: Omit<Event, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      console.log('Creating event:', data);
      
      const { error } = await supabase
        .from('events')
        .insert([data]);

      if (error) throw error;
      
      await fetchContentData(); // Refresh data
      return true;
    } catch (err) {
      console.error('Error creating event:', err);
      setError(err instanceof Error ? err.message : 'Failed to create event');
      return false;
    }
  };

  const deleteEvent = async (id: string) => {
    try {
      console.log('Deleting event:', id);
      
      const { error } = await supabase
        .from('events')
        .delete()
        .eq('id', id);

      if (error) throw error;
      
      await fetchContentData(); // Refresh data
      return true;
    } catch (err) {
      console.error('Error deleting event:', err);
      setError(err instanceof Error ? err.message : 'Failed to delete event');
      return false;
    }
  };

  // Helper function to get content section by page and section
  const getContentSection = (page: string, section: string, key: string): string => {
    const contentSection = contentSections.find(
      cs => cs.page === page && cs.section === section && cs.key === key
    );
    return contentSection?.content || '';
  };

  // Helper function to get site setting by key
  const getSiteSetting = (key: string): string => {
    const setting = siteSettings.find(s => s.key === key);
    return setting?.value || '';
  };

  // Helper function to get contact info by key
  const getContactInfo = (key: string): ContactInfo | null => {
    return contactInfo.find(ci => ci.key === key) || null;
  };

  // Helper function to get footer content by section
  const getFooterContent = (section: string): FooterContent | null => {
    return footerContent.find(fc => fc.section === section) || null;
  };

  const createClassScheduleEntry = async (data: Omit<ClassScheduleEntry, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const { error } = await supabase
        .from('class_schedule')
        .insert([{ ...data }]);
      if (error) throw error;
      await fetchContentData();
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create class schedule entry');
      return false;
    }
  };

  const updateClassScheduleEntry = async (id: string, data: Partial<ClassScheduleEntry>) => {
    try {
      const { error } = await supabase
        .from('class_schedule')
        .update({ ...data, updated_at: new Date().toISOString() })
        .eq('id', id);
      if (error) throw error;
      await fetchContentData();
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update class schedule entry');
      return false;
    }
  };

  const deleteClassScheduleEntry = async (id: string) => {
    try {
      const { error } = await supabase
        .from('class_schedule')
        .delete()
        .eq('id', id);
      if (error) throw error;
      await fetchContentData();
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete class schedule entry');
      return false;
    }
  };

  useEffect(() => {
    fetchContentData();
  }, []);

  return {
    // Data
    heroSlides,
    aboutCards,
    teamMembers,
    contactInfo,
    footerContent,
    navigationItems,
    siteSettings,
    contentSections,
    events,
    classSchedule,
    
    // State
    isLoading,
    error,
    
    // Actions
    refetch: fetchContentData,
    updateHeroSlide,
    createHeroSlide,
    updateAboutCard,
    createAboutCard,
    deleteAboutCard,
    updateTeamMember,
    createTeamMember,
    deleteTeamMember,
    updateContactInfo,
    createContactInfo,
    deleteContactInfo,
    updateFooterContent,
    createFooterContent,
    updateNavigationItem,
    createNavigationItem,
    deleteNavigationItem,
    updateContentSection,
    updateSiteSetting,
    updateSiteSettingFull,
    updateEvent,
    createEvent,
    deleteEvent,
    createClassScheduleEntry,
    updateClassScheduleEntry,
    deleteClassScheduleEntry,
    
    // Helpers
    getContentSection,
    getSiteSetting,
    getContactInfo,
    getFooterContent
  };
};
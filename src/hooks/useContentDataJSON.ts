import { useState, useEffect } from 'react';
import { jsonStorage } from '../lib/jsonStorage';
import { STORAGE_CONFIG } from '../config/storage';

// Exact same interfaces as the database version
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

export type AboutCard = {
  id: string;
  title: string;
  description: string;
  icon_emoji?: string;
  icon_name?: string;
  image_url?: string;
  gradient_from: string;
  gradient_to: string;
  icon_bg_color: string;
  sort_order: number;
  is_active: boolean;
};

export type TeamMember = {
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
};

export type ContactInfo = {
  id: string;
  key: string;
  title: string;
  value: string;
  link: string;
  icon_name: string;
  description: string;
  additional_data: any;
  is_active: boolean;
  sort_order: number;
};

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

interface PageSection {
  id: string;
  page_name: string;
  section_type: string;
  section_title: string;
  sort_order: number;
  is_active: boolean;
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

export const useContentDataJSON = () => {
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>([]);
  const [aboutCards, setAboutCards] = useState<AboutCard[]>([]);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [contactInfo, setContactInfo] = useState<ContactInfo[]>([]);
  const [footerContent, setFooterContent] = useState<FooterContent[]>([]);
  const [navigationItems, setNavigationItems] = useState<NavigationItem[]>([]);
  const [siteSettings, setSiteSettings] = useState<SiteSetting[]>([]);
  const [contentSections, setContentSections] = useState<ContentSection[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [pageSections, setPageSections] = useState<PageSection[]>([]);
  const [classSchedule, setClassSchedule] = useState<ClassScheduleEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Generate unique ID for new items
  const generateId = () => crypto.randomUUID();

  // Fetch all content data from JSON files
  const fetchContentData = async () => {
    try {
      setIsLoading(true);
      setError(null);

      console.log('Fetching content data from JSON storage...');

      // Initialize storage
      await jsonStorage.initializeStorage();

      // Fetch all content types in parallel
      const [
        heroSlidesData,
        aboutCardsData,
        teamMembersData,
        contactInfoData,
        footerContentData,
        navigationItemsData,
        siteSettingsData,
        contentSectionsData,
        eventsData,
        pageSectionsData,
        classScheduleData
      ] = await Promise.all([
        jsonStorage.readFile<HeroSlide>(STORAGE_CONFIG.jsonFiles.heroSlides),
        jsonStorage.readFile<AboutCard>(STORAGE_CONFIG.jsonFiles.aboutCards),
        jsonStorage.readFile<TeamMember>(STORAGE_CONFIG.jsonFiles.teamMembers),
        jsonStorage.readFile<ContactInfo>(STORAGE_CONFIG.jsonFiles.contactInfo),
        jsonStorage.readFile<FooterContent>(STORAGE_CONFIG.jsonFiles.footerContent),
        jsonStorage.readFile<NavigationItem>(STORAGE_CONFIG.jsonFiles.navigationItems),
        jsonStorage.readFile<SiteSetting>(STORAGE_CONFIG.jsonFiles.siteSettings),
        jsonStorage.readFile<ContentSection>(STORAGE_CONFIG.jsonFiles.contentSections),
        jsonStorage.readFile<Event>(STORAGE_CONFIG.jsonFiles.events),
        jsonStorage.readFile<PageSection>(STORAGE_CONFIG.jsonFiles.pageSections),
        jsonStorage.readFile<ClassScheduleEntry>(STORAGE_CONFIG.jsonFiles.classSchedule || 'content/class-schedule.json')
      ]);

      // Set data with sorting
      setHeroSlides(heroSlidesData.filter(item => item.is_active).sort((a, b) => a.sort_order - b.sort_order));
      setAboutCards(aboutCardsData.filter(item => item.is_active).sort((a, b) => a.sort_order - b.sort_order));
      setTeamMembers(teamMembersData.filter(item => item.is_active).sort((a, b) => a.sort_order - b.sort_order));
      setContactInfo(contactInfoData.filter(item => item.is_active).sort((a, b) => a.sort_order - b.sort_order));
      setFooterContent(footerContentData.filter(item => item.is_active).sort((a, b) => a.sort_order - b.sort_order));
      setNavigationItems(navigationItemsData.filter(item => item.is_active).sort((a, b) => a.sort_order - b.sort_order));
      setSiteSettings(siteSettingsData.filter(item => item.is_active));
      setContentSections(contentSectionsData.filter(item => item.is_active).sort((a, b) => a.sort_order - b.sort_order));
      setEvents(eventsData.filter(item => item.is_active).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
      setPageSections(pageSectionsData.filter(item => item.is_active).sort((a, b) => a.sort_order - b.sort_order));
      setClassSchedule(classScheduleData || []);

      console.log('JSON content data fetched successfully');

    } catch (err) {
      console.error('Error fetching JSON content data:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch content data');
    } finally {
      setIsLoading(false);
    }
  };

  // Update functions for each content type - IDENTICAL API to database version
  const updateHeroSlide = async (id: string, data: Partial<HeroSlide>) => {
    try {
      console.log('Updating hero slide:', id, data);
      
      const allSlides = await jsonStorage.readFile<HeroSlide>(STORAGE_CONFIG.jsonFiles.heroSlides);
      const updatedSlides = allSlides.map(slide => 
        slide.id === id ? { ...slide, ...data } : slide
      );
      
      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.heroSlides, updatedSlides);
      if (success) {
        await fetchContentData();
      }
      return success;
    } catch (err) {
      console.error('Error updating hero slide:', err);
      setError(err instanceof Error ? err.message : 'Failed to update hero slide');
      return false;
    }
  };

  const createHeroSlide = async (data: Omit<HeroSlide, 'id'>) => {
    try {
      console.log('Creating hero slide:', data);
      
      const allSlides = await jsonStorage.readFile<HeroSlide>(STORAGE_CONFIG.jsonFiles.heroSlides);
      const newSlide = { ...data, id: generateId() };
      const updatedSlides = [...allSlides, newSlide];
      
      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.heroSlides, updatedSlides);
      if (success) {
        await fetchContentData();
      }
      return success;
    } catch (err) {
      console.error('Error creating hero slide:', err);
      setError(err instanceof Error ? err.message : 'Failed to create hero slide');
      return false;
    }
  };

  const updateAboutCard = async (id: string, data: Partial<AboutCard>) => {
    try {
      console.log('Updating about card:', id, data);
      
      const allCards = await jsonStorage.readFile<AboutCard>(STORAGE_CONFIG.jsonFiles.aboutCards);
      const updatedCards = allCards.map(card => 
        card.id === id ? { ...card, ...data } : card
      );
      
      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.aboutCards, updatedCards);
      if (success) {
        await fetchContentData();
      }
      return success;
    } catch (err) {
      console.error('Error updating about card:', err);
      setError(err instanceof Error ? err.message : 'Failed to update about card');
      return false;
    }
  };

  const createAboutCard = async (data: Omit<AboutCard, 'id'>) => {
    try {
      console.log('Creating about card:', data);
      
      const allCards = await jsonStorage.readFile<AboutCard>(STORAGE_CONFIG.jsonFiles.aboutCards);
      const newCard = { ...data, id: generateId() };
      const updatedCards = [...allCards, newCard];
      
      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.aboutCards, updatedCards);
      if (success) {
        await fetchContentData();
      }
      return success;
    } catch (err) {
      console.error('Error creating about card:', err);
      setError(err instanceof Error ? err.message : 'Failed to create about card');
      return false;
    }
  };

  const deleteAboutCard = async (id: string) => {
    try {
      console.log('Deleting about card:', id);
      const allCards = await jsonStorage.readFile<AboutCard>(STORAGE_CONFIG.jsonFiles.aboutCards);
      const updatedCards = allCards.filter(card => card.id !== id);
      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.aboutCards, updatedCards);
      if (success) {
        await fetchContentData();
      }
      return success;
    } catch (err) {
      console.error('Error deleting about card:', err);
      setError(err instanceof Error ? err.message : 'Failed to delete about card');
      return false;
    }
  };

  const updateTeamMember = async (id: string, data: Partial<TeamMember>) => {
    try {
      console.log('Updating team member:', id, data);
      
      const allMembers = await jsonStorage.readFile<TeamMember>(STORAGE_CONFIG.jsonFiles.teamMembers);
      const updatedMembers = allMembers.map(member => 
        member.id === id ? { ...member, ...data } : member
      );
      
      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.teamMembers, updatedMembers);
      if (success) {
        await fetchContentData();
      }
      return success;
    } catch (err) {
      console.error('Error updating team member:', err);
      setError(err instanceof Error ? err.message : 'Failed to update team member');
      return false;
    }
  };

  const createTeamMember = async (data: Omit<TeamMember, 'id'>) => {
    try {
      console.log('Creating team member:', data);
      
      const allMembers = await jsonStorage.readFile<TeamMember>(STORAGE_CONFIG.jsonFiles.teamMembers);
      const newMember = { ...data, id: generateId() };
      const updatedMembers = [...allMembers, newMember];
      
      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.teamMembers, updatedMembers);
      if (success) {
        await fetchContentData();
      }
      return success;
    } catch (err) {
      console.error('Error creating team member:', err);
      setError(err instanceof Error ? err.message : 'Failed to create team member');
      return false;
    }
  };

  const deleteTeamMember = async (id: string) => {
    try {
      console.log('Deleting team member:', id);
      const allMembers = await jsonStorage.readFile<TeamMember>(STORAGE_CONFIG.jsonFiles.teamMembers);
      const updatedMembers = allMembers.filter(member => member.id !== id);
      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.teamMembers, updatedMembers);
      if (success) {
        await fetchContentData();
      }
      return success;
    } catch (err) {
      console.error('Error deleting team member:', err);
      setError(err instanceof Error ? err.message : 'Failed to delete team member');
      return false;
    }
  };

  const updateContactInfo = async (id: string, data: Partial<ContactInfo>) => {
    try {
      console.log('Updating contact info:', id, data);
      
      const allContacts = await jsonStorage.readFile<ContactInfo>(STORAGE_CONFIG.jsonFiles.contactInfo);
      const updatedContacts = allContacts.map(contact => 
        contact.id === id ? { ...contact, ...data } : contact
      );
      
      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.contactInfo, updatedContacts);
      if (success) {
        await fetchContentData();
      }
      return success;
    } catch (err) {
      console.error('Error updating contact info:', err);
      setError(err instanceof Error ? err.message : 'Failed to update contact info');
      return false;
    }
  };

  const createContactInfo = async (data: Omit<ContactInfo, 'id'>) => {
    try {
      console.log('Creating contact info:', data);
      
      const allContacts = await jsonStorage.readFile<ContactInfo>(STORAGE_CONFIG.jsonFiles.contactInfo);
      const newContact = { ...data, id: generateId() };
      const updatedContacts = [...allContacts, newContact];
      
      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.contactInfo, updatedContacts);
      if (success) {
        await fetchContentData();
      }
      return success;
    } catch (err) {
      console.error('Error creating contact info:', err);
      setError(err instanceof Error ? err.message : 'Failed to create contact info');
      return false;
    }
  };

  const deleteContactInfo = async (id: string) => {
    try {
      console.log('Deleting contact info:', id);
      const allContacts = await jsonStorage.readFile<ContactInfo>(STORAGE_CONFIG.jsonFiles.contactInfo);
      const updatedContacts = allContacts.filter(contact => contact.id !== id);
      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.contactInfo, updatedContacts);
      if (success) {
        await fetchContentData();
      }
      return success;
    } catch (err) {
      console.error('Error deleting contact info:', err);
      setError(err instanceof Error ? err.message : 'Failed to delete contact info');
      return false;
    }
  };

  const updateFooterContent = async (id: string, data: Partial<FooterContent>) => {
    try {
      console.log('Updating footer content:', id, data);
      
      const allFooter = await jsonStorage.readFile<FooterContent>(STORAGE_CONFIG.jsonFiles.footerContent);
      const updatedFooter = allFooter.map(footer => 
        footer.id === id ? { ...footer, ...data } : footer
      );
      
      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.footerContent, updatedFooter);
      if (success) {
        await fetchContentData();
      }
      return success;
    } catch (err) {
      console.error('Error updating footer content:', err);
      setError(err instanceof Error ? err.message : 'Failed to update footer content');
      return false;
    }
  };

  const createFooterContent = async (data: Omit<FooterContent, 'id'>) => {
    try {
      console.log('Creating footer content:', data);
      
      const allFooter = await jsonStorage.readFile<FooterContent>(STORAGE_CONFIG.jsonFiles.footerContent);
      const newFooter = { ...data, id: generateId() };
      const updatedFooter = [...allFooter, newFooter];
      
      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.footerContent, updatedFooter);
      if (success) {
        await fetchContentData();
      }
      return success;
    } catch (err) {
      console.error('Error creating footer content:', err);
      setError(err instanceof Error ? err.message : 'Failed to create footer content');
      return false;
    }
  };

  const updateNavigationItem = async (id: string, data: Partial<NavigationItem>) => {
    try {
      console.log('Updating navigation item:', id, data);
      
      const allNav = await jsonStorage.readFile<NavigationItem>(STORAGE_CONFIG.jsonFiles.navigationItems);
      const updatedNav = allNav.map(nav => 
        nav.id === id ? { ...nav, ...data } : nav
      );
      
      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.navigationItems, updatedNav);
      if (success) {
        await fetchContentData();
      }
      return success;
    } catch (err) {
      console.error('Error updating navigation item:', err);
      setError(err instanceof Error ? err.message : 'Failed to update navigation item');
      return false;
    }
  };

  const createNavigationItem = async (data: Omit<NavigationItem, 'id'>) => {
    try {
      console.log('Creating navigation item:', data);
      
      const allNav = await jsonStorage.readFile<NavigationItem>(STORAGE_CONFIG.jsonFiles.navigationItems);
      const newNav = { ...data, id: generateId() };
      const updatedNav = [...allNav, newNav];
      
      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.navigationItems, updatedNav);
      if (success) {
        await fetchContentData();
      }
      return success;
    } catch (err) {
      console.error('Error creating navigation item:', err);
      setError(err instanceof Error ? err.message : 'Failed to create navigation item');
      return false;
    }
  };

  const deleteNavigationItem = async (id: string) => {
    try {
      console.log('Deleting navigation item:', id);
      
      const allNav = await jsonStorage.readFile<NavigationItem>(STORAGE_CONFIG.jsonFiles.navigationItems);
      const updatedNav = allNav.filter(nav => nav.id !== id);
      
      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.navigationItems, updatedNav);
      if (success) {
        await fetchContentData();
      }
      return success;
    } catch (err) {
      console.error('Error deleting navigation item:', err);
      setError(err instanceof Error ? err.message : 'Failed to delete navigation item');
      return false;
    }
  };

  const updateContentSection = async (id: string, data: Partial<ContentSection>) => {
    try {
      console.log('Updating content section:', id, data);
      
      const allSections = await jsonStorage.readFile<ContentSection>(STORAGE_CONFIG.jsonFiles.contentSections);
      const updatedSections = allSections.map(section => 
        section.id === id ? { ...section, ...data } : section
      );
      
      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.contentSections, updatedSections);
      if (success) {
        await fetchContentData();
      }
      return success;
    } catch (err) {
      console.error('Error updating content section:', err);
      setError(err instanceof Error ? err.message : 'Failed to update content section');
      return false;
    }
  };

  const updateSiteSetting = async (key: string, value: string) => {
    try {
      console.log('Updating site setting:', key, value);
      
      const allSettings = await jsonStorage.readFile<SiteSetting>(STORAGE_CONFIG.jsonFiles.siteSettings);
      const existingIndex = allSettings.findIndex(setting => setting.key === key);
      
      let updatedSettings;
      if (existingIndex >= 0) {
        updatedSettings = allSettings.map(setting => 
          setting.key === key ? { ...setting, value, is_active: true } : setting
        );
      } else {
        const newSetting = {
          id: generateId(),
          key,
          value,
          data_type: 'text',
          category: 'general',
          description: '',
          is_active: true
        };
        updatedSettings = [...allSettings, newSetting];
      }
      
      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.siteSettings, updatedSettings);
      if (success) {
        await fetchContentData();
      }
      return success;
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
      const allSettings = await jsonStorage.readFile<SiteSetting>(STORAGE_CONFIG.jsonFiles.siteSettings);
      const updatedSettings = allSettings.map(setting =>
        setting.key === key
          ? { ...setting, value, data_type, category, description, is_active: true }
          : setting
      );
      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.siteSettings, updatedSettings);
      if (success) {
        await fetchContentData();
      }
      return success;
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
      
      const allEvents = await jsonStorage.readFile<Event>(STORAGE_CONFIG.jsonFiles.events);
      const updatedEvents = allEvents.map(event => 
        event.id === id ? { ...event, ...data, updated_at: new Date().toISOString() } : event
      );
      
      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.events, updatedEvents);
      if (success) {
        await fetchContentData();
      }
      return success;
    } catch (err) {
      console.error('Error updating event:', err);
      setError(err instanceof Error ? err.message : 'Failed to update event');
      return false;
    }
  };

  const createEvent = async (data: Omit<Event, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      console.log('Creating event:', data);
      
      const allEvents = await jsonStorage.readFile<Event>(STORAGE_CONFIG.jsonFiles.events);
      const newEvent = {
        ...data,
        id: generateId(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      const updatedEvents = [...allEvents, newEvent];
      
      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.events, updatedEvents);
      if (success) {
        await fetchContentData();
      }
      return success;
    } catch (err) {
      console.error('Error creating event:', err);
      setError(err instanceof Error ? err.message : 'Failed to create event');
      return false;
    }
  };

  const deleteEvent = async (id: string) => {
    try {
      console.log('Deleting event:', id);
      
      const allEvents = await jsonStorage.readFile<Event>(STORAGE_CONFIG.jsonFiles.events);
      const updatedEvents = allEvents.filter(event => event.id !== id);
      
      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.events, updatedEvents);
      if (success) {
        await fetchContentData();
      }
      return success;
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
      const allEntries = await jsonStorage.readFile<ClassScheduleEntry>(STORAGE_CONFIG.jsonFiles.classSchedule || 'content/class-schedule.json');
      const newEntry = {
        ...data,
        id: generateId(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      const updatedEntries = [...allEntries, newEntry];
      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.classSchedule || 'content/class-schedule.json', updatedEntries);
      if (success) await fetchContentData();
      return success;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create class schedule entry');
      return false;
    }
  };

  const updateClassScheduleEntry = async (id: string, data: Partial<ClassScheduleEntry>) => {
    try {
      const allEntries = await jsonStorage.readFile<ClassScheduleEntry>(STORAGE_CONFIG.jsonFiles.classSchedule || 'content/class-schedule.json');
      const updatedEntries = allEntries.map(entry =>
        entry.id === id ? { ...entry, ...data, updated_at: new Date().toISOString() } : entry
      );
      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.classSchedule || 'content/class-schedule.json', updatedEntries);
      if (success) await fetchContentData();
      return success;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update class schedule entry');
      return false;
    }
  };

  const deleteClassScheduleEntry = async (id: string) => {
    try {
      const allEntries = await jsonStorage.readFile<ClassScheduleEntry>(STORAGE_CONFIG.jsonFiles.classSchedule || 'content/class-schedule.json');
      const updatedEntries = allEntries.filter(entry => entry.id !== id);
      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.classSchedule || 'content/class-schedule.json', updatedEntries);
      if (success) await fetchContentData();
      return success;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete class schedule entry');
      return false;
    }
  };

  useEffect(() => {
    fetchContentData();
  }, []);

  return {
    // Data - IDENTICAL to database version
    heroSlides,
    aboutCards,
    teamMembers,
    contactInfo,
    footerContent,
    navigationItems,
    siteSettings,
    contentSections,
    events,
    pageSections,
    classSchedule,
    
    // State - IDENTICAL to database version
    isLoading,
    error,
    
    // Actions - IDENTICAL API to database version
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
    
    // Helpers - IDENTICAL to database version
    getContentSection,
    getSiteSetting,
    getContactInfo,
    getFooterContent
  };
};
// Migration utility to help users move from database to JSON storage
// This preserves all data during migration

import { supabase } from '../lib/supabase';
import { jsonStorage } from '../lib/jsonStorage';
import { STORAGE_CONFIG } from '../config/storage';
import { useContentData } from '../hooks/useContentData';

interface MigrationResult {
  success: boolean;
  message: string;
  migratedTables: string[];
  errors: string[];
  storageError?: string;
}

export const migrateFromDatabaseToJSON = async (): Promise<MigrationResult> => {
  const result: MigrationResult = {
    success: false,
    message: '',
    migratedTables: [],
    errors: []
  };

  try {
    console.log('Starting migration from database to JSON storage...');
    
    // Check if storage is ready first
    const storageCheck = await jsonStorage.isStorageReady();
    if (!storageCheck.ready) {
      result.storageError = storageCheck.error;
      result.message = `Storage not ready: ${storageCheck.error}`;
      result.errors.push(`Storage error: ${storageCheck.error}`);
      return result;
    }

    // Initialize JSON storage
    const initResult = await jsonStorage.initializeStorage();
    if (!initResult.success) {
      result.storageError = initResult.error;
      result.message = `Storage initialization failed: ${initResult.error}`;
      result.errors.push(`Storage initialization error: ${initResult.error}`);
      return result;
    }

    // Define all tables to migrate
    const tablesToMigrate = [
      { table: 'hero_slides', file: STORAGE_CONFIG.jsonFiles.heroSlides },
      { table: 'about_cards', file: STORAGE_CONFIG.jsonFiles.aboutCards },
      { table: 'team_members', file: STORAGE_CONFIG.jsonFiles.teamMembers },
      { table: 'contact_info', file: STORAGE_CONFIG.jsonFiles.contactInfo },
      { table: 'footer_content', file: STORAGE_CONFIG.jsonFiles.footerContent },
      { table: 'navigation_items', file: STORAGE_CONFIG.jsonFiles.navigationItems },
      { table: 'site_settings', file: STORAGE_CONFIG.jsonFiles.siteSettings },
      { table: 'content_sections', file: STORAGE_CONFIG.jsonFiles.contentSections },
      { table: 'class_schedule', file: STORAGE_CONFIG.jsonFiles.classSchedule },
      { table: 'events', file: STORAGE_CONFIG.jsonFiles.events },
      { table: 'page_sections', file: STORAGE_CONFIG.jsonFiles.pageSections }
    ];

    // Migrate each table
    for (const { table, file } of tablesToMigrate) {
      try {
        console.log(`Migrating ${table}...`);
        
        // Fetch all data from database table
        const { data, error } = await supabase
          .from(table)
          .select('*')
          .order('created_at', { ascending: true });

        if (error) {
          console.warn(`Warning: Could not fetch ${table}:`, error.message);
          result.errors.push(`${table}: ${error.message}`);
          continue;
        }

        if (!data || data.length === 0) {
          console.log(`${table} is empty, skipping...`);
          continue;
        }

        // Write data to JSON file
        const writeResult = await jsonStorage.writeFile(file, data);
        
        if (writeResult.success) {
          result.migratedTables.push(table);
          console.log(`✅ Successfully migrated ${table} (${data.length} records)`);
        } else {
          result.errors.push(`${table}: ${writeResult.error || 'Failed to write JSON file'}`);
          console.error(`❌ Failed to migrate ${table}: ${writeResult.error}`);
        }
        
      } catch (tableError) {
        const errorMsg = tableError instanceof Error ? tableError.message : 'Unknown error';
        result.errors.push(`${table}: ${errorMsg}`);
        console.error(`❌ Error migrating ${table}:`, tableError);
      }
    }

    // Determine overall success
    result.success = result.migratedTables.length > 0;
    
    if (result.success) {
      result.message = `Successfully migrated ${result.migratedTables.length} tables to JSON storage.`;
      if (result.errors.length > 0) {
        result.message += ` ${result.errors.length} tables had issues.`;
      }
    } else {
      result.message = 'Migration failed. No tables were successfully migrated.';
    }

    console.log('Migration completed:', result);
    return result;

  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'Unknown error';
    result.errors.push(`Migration failed: ${errorMsg}`);
    result.message = `Migration failed: ${errorMsg}`;
    console.error('Migration failed:', error);
    return result;
  }
};

export const initializeJSONWithDefaults = async (): Promise<{ success: boolean; error?: string }> => {
  try {
    console.log('Initializing JSON storage with default data...');
    
    // Check if storage is ready first
    const storageCheck = await jsonStorage.isStorageReady();
    if (!storageCheck.ready) {
      return { success: false, error: storageCheck.error };
    }

    const initResult = await jsonStorage.initializeStorage();
    if (!initResult.success) {
      return { success: false, error: initResult.error };
    }

    // Default data for each content type
    const defaultData = {
      [STORAGE_CONFIG.jsonFiles.heroSlides]: [
        {
          id: crypto.randomUUID(),
          title: 'Welcome to Our',
          subtitle: 'Sports Club',
          description: 'Join us for fitness, fun, and community. Discover classes, events, and programs for all ages and abilities.',
          image_url: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=2070&q=80',
          primary_button_text: 'Join the Club',
          primary_button_action: 'contact',
          secondary_button_text: 'Learn More',
          secondary_button_action: 'about',
          icon_name: 'Building2',
          sort_order: 1,
          is_active: true
        }
      ],
      [STORAGE_CONFIG.jsonFiles.aboutCards]: [
        {
          id: crypto.randomUUID(),
          title: 'Our Mission',
          subtitle: '',
          description: 'To inspire healthy living, foster community unity, and promote personal growth through sports, fitness, and wellness programs.',
          image_url: '',
          primary_button_text: '',
          primary_button_action: '',
          secondary_button_text: '',
          secondary_button_action: '',
          icon_name: '',
          icon_emoji: '🏆',
          gradient_from: 'teal-50',
          gradient_to: 'blue-50',
          icon_bg_color: 'teal-100',
          sort_order: 1,
          is_active: true
        },
        {
          id: crypto.randomUUID(),
          title: 'Education',
          subtitle: '',
          description: 'Offering comprehensive sports education and training programs for all ages, including group classes, workshops, and personal coaching.',
          image_url: '',
          primary_button_text: '',
          primary_button_action: '',
          secondary_button_text: '',
          secondary_button_action: '',
          icon_name: '',
          icon_emoji: '📚',
          gradient_from: 'blue-50',
          gradient_to: 'purple-50',
          icon_bg_color: 'blue-100',
          sort_order: 2,
          is_active: true
        }
      ],
      [STORAGE_CONFIG.jsonFiles.classSchedule]: [],
    };

    const emptyFiles = [
      STORAGE_CONFIG.jsonFiles.siteSettings,
      STORAGE_CONFIG.jsonFiles.pageSections,
      STORAGE_CONFIG.jsonFiles.teamMembers,
      STORAGE_CONFIG.jsonFiles.contactInfo,
      STORAGE_CONFIG.jsonFiles.footerContent,
      STORAGE_CONFIG.jsonFiles.navigationItems,
      STORAGE_CONFIG.jsonFiles.contentSections,
      STORAGE_CONFIG.jsonFiles.classSchedule,
      STORAGE_CONFIG.jsonFiles.events
    ];

    // Initialize files that don't exist with default data
    for (const [fileName, data] of Object.entries(defaultData)) {
      const existingData = await jsonStorage.readFile(fileName);
      if (existingData.length === 0) {
        const writeResult = await jsonStorage.writeFile(fileName, data);
        if (writeResult.success) {
          console.log(`✅ Initialized ${fileName} with default data`);
        } else {
          console.error(`❌ Failed to initialize ${fileName}: ${writeResult.error}`);
          return { success: false, error: `Failed to initialize ${fileName}: ${writeResult.error}` };
        }
      }
    }

    // Initialize empty arrays for other files
    for (const fileName of emptyFiles) {
      const existingData = await jsonStorage.readFile(fileName);
      if (existingData.length === 0) {
        const writeResult = await jsonStorage.writeFile(fileName, []);
        if (writeResult.success) {
          console.log(`✅ Initialized ${fileName} with empty array`);
        } else {
          console.error(`❌ Failed to initialize ${fileName}: ${writeResult.error}`);
          return { success: false, error: `Failed to initialize ${fileName}: ${writeResult.error}` };
        }
      }
    }

    console.log('✅ JSON storage initialized successfully');
    return { success: true };

  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'Unknown error';
    console.error('❌ Failed to initialize JSON storage:', error);
    return { success: false, error: errorMsg };
  }
};

/**
 * Utility to add homepage fallback events to the CMS events store if not already present.
 * Usage: import and call addHomepageEventsToCMS() from a script or dev tool.
 */
export async function addHomepageEventsToCMS() {
  const { events, createEvent } = useContentData();

  // These are the fallback events from AllEventsPage/HomePage
  const homepageEvents = [
    {
      title: "Yoga Class",
      date: "2025-01-10",
      time: "9:00 AM",
      location: "Main Studio",
      description: "Join us for a relaxing yoga session led by Coach Sarah.",
      full_description: "Start your day with a rejuvenating yoga class suitable for all levels. Bring your own mat and water bottle.",
      attendees: 30,
      category: "Fitness",
      image_url: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=500&q=80",
      requirements: ["Arrive 10 minutes early", "Bring your own mat"],
      contact: "For more information, contact Coach Sarah at sarah@sportsclub.org",
      is_active: true,
      sort_order: 1
    },
    {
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
      contact: "Contact events@sportsclub.org for details.",
      is_active: true,
      sort_order: 2
    },
    {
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
      contact: "Workshop materials provided - info@sportsclub.org",
      is_active: true,
      sort_order: 3
    }
  ];

  // Only add events that don't already exist (by title and date)
  for (const event of homepageEvents) {
    const exists = events.some(e => e.title === event.title && e.date === event.date);
    if (!exists) {
      await createEvent(event);
    }
  }

  console.log('Homepage events added to CMS if missing.');
}
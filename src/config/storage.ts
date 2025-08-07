// Storage configuration - allows switching between database and JSON storage
export type StorageMode = 'database' | 'json';

export const STORAGE_MODE: StorageMode = (import.meta.env.VITE_STORAGE_MODE as StorageMode) || 'database';
const PROJECT_PREFIX = import.meta.env.VITE_PROJECT_NAME ? `${import.meta.env.VITE_PROJECT_NAME}` : '';

export const STORAGE_CONFIG = {
  mode: STORAGE_MODE,
  jsonFiles: {
    heroSlides: `${PROJECT_PREFIX}-content/hero-slides.json`,
    aboutCards: `${PROJECT_PREFIX}-content/about-cards.json`,
    teamMembers: `${PROJECT_PREFIX}-content/team-members.json`,
    contactInfo: `${PROJECT_PREFIX}-content/contact-info.json`,
    footerContent: `${PROJECT_PREFIX}-content/footer-content.json`,
    navigationItems: `${PROJECT_PREFIX}-content/navigation-items.json`,
    siteSettings: `${PROJECT_PREFIX}-content/site-settings.json`,
    contentSections: `${PROJECT_PREFIX}-content/content-sections.json`,
    events: `${PROJECT_PREFIX}-content/events.json`,
    pageSections: `${PROJECT_PREFIX}-content/page-sections.json`,
    classSchedule: `${PROJECT_PREFIX}-content/class-schedule.json`
  }
};
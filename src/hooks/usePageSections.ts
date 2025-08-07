// Storage adapter for page sections - routes to appropriate implementation
// This preserves the EXACT SAME API while allowing storage mode switching

import { STORAGE_CONFIG } from '../config/storage';
import { usePageSectionsDatabase } from './usePageSectionsDatabase';
import { usePageSectionsJSON } from './usePageSectionsJSON';

export const usePageSections = (pageName: string = 'homepage') => {
  console.log(`Using ${STORAGE_CONFIG.mode} storage mode for page sections`);
  
  if (STORAGE_CONFIG.mode === 'json') {
    return usePageSectionsJSON(pageName);
  }
  
  // Default to database storage
  return usePageSectionsDatabase(pageName);
};
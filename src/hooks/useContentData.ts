// Storage adapter - routes to appropriate implementation based on configuration
// This preserves the EXACT SAME API while allowing storage mode switching

import { STORAGE_CONFIG } from '../config/storage';
import { useContentDataDatabase } from './useContentDataDatabase';
import { useContentDataJSON } from './useContentDataJSON';

export const useContentData = () => {
  console.log(`Using ${STORAGE_CONFIG.mode} storage mode`);
  
  if (STORAGE_CONFIG.mode === 'json') {
    return useContentDataJSON();
  }
  
  // Default to database storage
  return useContentDataDatabase();
};
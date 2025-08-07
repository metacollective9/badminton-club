import { supabase } from './supabase';

export class JSONStorageManager {
  private cache = new Map<string, any>();
  private cacheTimestamps = new Map<string, number>();
  private readonly CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
  private bucketInitialized = false;

  private isCacheValid(fileName: string): boolean {
    const timestamp = this.cacheTimestamps.get(fileName);
    if (!timestamp) return false;
    return Date.now() - timestamp < this.CACHE_DURATION;
  }

  private async ensureBucketExists(): Promise<{ exists: boolean; error?: string }> {
    if (this.bucketInitialized) return { exists: true };

    try {
      // Check if we can access the content bucket directly
      const { data, error } = await supabase.storage.from('content').list();
      
      if (error) {
        // If we get a specific error about the bucket not existing
        if (error.message?.includes('not found') || 
            error.message?.includes('does not exist') ||
            error.message?.includes('The resource was not found')) {
          console.warn('Content bucket not found:', error.message);
          return { 
            exists: false, 
            error: 'Storage bucket "content" not found. Please create it manually in your Supabase dashboard.' 
          };
        }
        
        // Other access errors
        console.warn('Unable to access content bucket:', error);
        return {
          exists: false,
          error: `Unable to access content bucket: ${error.message}. Check bucket permissions.`
        };
      }
      
      // If we get here, the bucket exists and we can access it
      this.bucketInitialized = true;
      return { exists: true };
    } catch (error) {
      console.warn('Error checking storage bucket:', error);
      return { 
        exists: false, 
        error: `Error checking storage bucket: ${error instanceof Error ? error.message : 'Unknown error'}` 
      };
    }
  }

  async readFile<T>(fileName: string): Promise<T[]> {
    // Check cache first
    if (this.isCacheValid(fileName) && this.cache.has(fileName)) {
      return this.cache.get(fileName);
    }

    // Ensure bucket exists before attempting to read
    const bucketCheck = await this.ensureBucketExists();
    if (!bucketCheck.exists) {
      console.warn(`Storage bucket not available. Returning empty array for ${fileName}`);
      return [];
    }

    try {
      const { data, error } = await supabase.storage
        .from('content')
        .download(fileName);

      if (error) {
        // If file doesn't exist, that's normal for first-time usage
        if (error.message?.includes('not found') || error.message?.includes('does not exist')) {
          console.info(`File ${fileName} not found, returning empty array (this is normal for first-time usage)`);
        } else {
          console.warn(`Error downloading ${fileName}:`, error);
        }
        return [];
      }

      const text = await data.text();
      const parsed = JSON.parse(text);
      
      // Update cache
      this.cache.set(fileName, parsed);
      this.cacheTimestamps.set(fileName, Date.now());
      
      return parsed;
    } catch (error) {
      console.warn(`Error reading ${fileName}, returning empty array:`, error);
      return [];
    }
  }

  async writeFile<T>(fileName: string, data: T[]): Promise<{ success: boolean; error?: string }> {
    // Ensure bucket exists before attempting to write
    const bucketCheck = await this.ensureBucketExists();
    if (!bucketCheck.exists) {
      const errorMsg = `Cannot write ${fileName}: ${bucketCheck.error}`;
      console.error(errorMsg);
      return { success: false, error: bucketCheck.error };
    }

    try {
      const jsonString = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonString], { type: 'application/json' });

      const { error } = await supabase.storage
        .from('content')
        .upload(fileName, blob, { upsert: true });

      if (error) {
        const errorMsg = `Error writing ${fileName}: ${error.message}`;
        console.error(errorMsg);
        return { success: false, error: error.message };
      }

      // Update cache
      this.cache.set(fileName, data);
      this.cacheTimestamps.set(fileName, Date.now());
      
      return { success: true };
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Unknown error';
      console.error(`Error writing ${fileName}:`, error);
      return { success: false, error: errorMsg };
    }
  }

  async initializeStorage(): Promise<{ success: boolean; error?: string }> {
    const bucketCheck = await this.ensureBucketExists();
    if (!bucketCheck.exists) {
      return { success: false, error: bucketCheck.error };
    }
    
    console.log('Storage initialization complete.');
    return { success: true };
  }

  clearCache(): void {
    this.cache.clear();
    this.cacheTimestamps.clear();
  }

  // Helper method to check if storage is properly configured
  async isStorageReady(): Promise<{ ready: boolean; error?: string }> {
    try {
      // Direct check for bucket access
      const { data, error } = await supabase.storage.from('content').list();
      
      if (error) {
        // If we get a specific error about the bucket not existing
        if (error.message?.includes('not found') || 
            error.message?.includes('does not exist') ||
            error.message?.includes('The resource was not found')) {
          console.warn('Content bucket not found:', error.message);
          return { 
            ready: false, 
            error: 'Storage bucket "content" not found. Please create it manually in your Supabase dashboard.' 
          };
        }
        
        // Other access errors
        console.warn('Unable to access content bucket:', error);
        return {
          ready: false,
          error: `Unable to access content bucket: ${error.message}. Check bucket permissions.`
        };
      }
      
      // If we get here, the bucket exists and we can access it
      this.bucketInitialized = true;
      return { ready: true };
    } catch (error) {
      console.warn('Error checking storage bucket:', error);
      return { 
        ready: false, 
        error: `Error checking storage bucket: ${error instanceof Error ? error.message : 'Unknown error'}` 
      };
    }
  }
}

export const jsonStorage = new JSONStorageManager();
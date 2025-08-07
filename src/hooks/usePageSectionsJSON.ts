import { useState, useEffect } from 'react';
import { jsonStorage } from '../lib/jsonStorage';
import { STORAGE_CONFIG } from '../config/storage';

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

export const usePageSectionsJSON = (pageName: string = 'homepage') => {
  const [sections, setSections] = useState<PageSection[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const generateId = () => crypto.randomUUID();

  const fetchSections = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const allSections = await jsonStorage.readFile<PageSection>(STORAGE_CONFIG.jsonFiles.pageSections);
      const filteredSections = allSections
        .filter(section => section.page_name === pageName && section.is_active)
        .sort((a, b) => a.sort_order - b.sort_order);

      setSections(filteredSections);
    } catch (err) {
      console.error('Error fetching page sections:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch page sections');
    } finally {
      setIsLoading(false);
    }
  };

  const updateSectionOrder = async (sectionId: string, newSortOrder: number) => {
    try {
      const allSections = await jsonStorage.readFile<PageSection>(STORAGE_CONFIG.jsonFiles.pageSections);
      const updatedSections = allSections.map(section =>
        section.id === sectionId ? { ...section, sort_order: newSortOrder } : section
      );

      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.pageSections, updatedSections);
      if (success) {
        await fetchSections();
      }
      return success;
    } catch (err) {
      console.error('Error updating section order:', err);
      setError(err instanceof Error ? err.message : 'Failed to update section order');
      return false;
    }
  };

  const toggleSectionVisibility = async (sectionId: string, isActive: boolean) => {
    try {
      const allSections = await jsonStorage.readFile<PageSection>(STORAGE_CONFIG.jsonFiles.pageSections);
      const updatedSections = allSections.map(section =>
        section.id === sectionId ? { ...section, is_active: isActive } : section
      );

      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.pageSections, updatedSections);
      if (success) {
        await fetchSections();
      }
      return success;
    } catch (err) {
      console.error('Error toggling section visibility:', err);
      setError(err instanceof Error ? err.message : 'Failed to toggle section visibility');
      return false;
    }
  };

  const updateSectionTitle = async (sectionId: string, title: string) => {
    try {
      const allSections = await jsonStorage.readFile<PageSection>(STORAGE_CONFIG.jsonFiles.pageSections);
      const updatedSections = allSections.map(section =>
        section.id === sectionId ? { ...section, section_title: title } : section
      );

      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.pageSections, updatedSections);
      if (success) {
        await fetchSections();
      }
      return success;
    } catch (err) {
      console.error('Error updating section title:', err);
      setError(err instanceof Error ? err.message : 'Failed to update section title');
      return false;
    }
  };

  const updateSectionMeta = async (sectionId: string, title: string, type: string) => {
    try {
      const allSections = await jsonStorage.readFile<PageSection>(STORAGE_CONFIG.jsonFiles.pageSections);
      const updatedSections = allSections.map(section =>
        section.id === sectionId ? { ...section, section_title: title, section_type: type } : section
      );
      const success = await jsonStorage.writeFile(STORAGE_CONFIG.jsonFiles.pageSections, updatedSections);
      if (success) {
        await fetchSections();
      }
      return success;
    } catch (err) {
      console.error('Error updating section meta:', err);
      setError(err instanceof Error ? err.message : 'Failed to update section meta');
      return false;
    }
  };

  useEffect(() => {
    fetchSections();
  }, [pageName]);

  return {
    sections,
    isLoading,
    error,
    refetch: fetchSections,
    updateSectionOrder,
    toggleSectionVisibility,
    updateSectionTitle,
    updateSectionMeta
  };
};
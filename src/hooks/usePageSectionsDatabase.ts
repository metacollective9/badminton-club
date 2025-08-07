// This is the ORIGINAL database implementation for page sections - UNCHANGED
// Renamed from usePageSections.ts to preserve existing functionality

import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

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

export const usePageSectionsDatabase = (pageName: string = 'homepage') => {
  const [sections, setSections] = useState<PageSection[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSections = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from('page_sections')
        .select('*')
        .eq('page_name', pageName)
        .eq('is_active', true)
        .order('sort_order', { ascending: true });

      if (error) throw error;
      setSections(data || []);
    } catch (err) {
      console.error('Error fetching page sections:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch page sections');
    } finally {
      setIsLoading(false);
    }
  };

  const updateSectionOrder = async (sectionId: string, newSortOrder: number) => {
    try {
      const { error } = await supabase
        .from('page_sections')
        .update({ sort_order: newSortOrder })
        .eq('id', sectionId);

      if (error) throw error;
      await fetchSections();
      return true;
    } catch (err) {
      console.error('Error updating section order:', err);
      setError(err instanceof Error ? err.message : 'Failed to update section order');
      return false;
    }
  };

  const toggleSectionVisibility = async (sectionId: string, isActive: boolean) => {
    try {
      const { error } = await supabase
        .from('page_sections')
        .update({ is_active: isActive })
        .eq('id', sectionId);

      if (error) throw error;
      await fetchSections();
      return true;
    } catch (err) {
      console.error('Error toggling section visibility:', err);
      setError(err instanceof Error ? err.message : 'Failed to toggle section visibility');
      return false;
    }
  };

  const updateSectionTitle = async (sectionId: string, title: string) => {
    try {
      const { error } = await supabase
        .from('page_sections')
        .update({ section_title: title })
        .eq('id', sectionId);

      if (error) throw error;
      await fetchSections();
      return true;
    } catch (err) {
      console.error('Error updating section title:', err);
      setError(err instanceof Error ? err.message : 'Failed to update section title');
      return false;
    }
  };

  const updateSectionMeta = async (sectionId: string, title: string, type: string) => {
    try {
      const { error } = await supabase
        .from('page_sections')
        .update({ section_title: title, section_type: type })
        .eq('id', sectionId);
      if (error) throw error;
      await fetchSections();
      return true;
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
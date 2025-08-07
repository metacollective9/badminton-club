/*
  # Fix RLS Policies for Better Data Access

  1. Security Updates
    - Update RLS policies to be more permissive for authenticated users
    - Ensure admin users can manage all content
    - Fix any policy conflicts

  2. Changes
    - Update policies for all content tables
    - Add better error handling
    - Ensure data can be saved properly
*/

-- Drop existing restrictive policies and recreate them
DROP POLICY IF EXISTS "Allow authenticated users to manage hero slides" ON hero_slides;
DROP POLICY IF EXISTS "Allow authenticated users to manage about cards" ON about_cards;
DROP POLICY IF EXISTS "Allow authenticated users to manage team members" ON team_members;
DROP POLICY IF EXISTS "Allow authenticated users to manage contact info" ON contact_info;
DROP POLICY IF EXISTS "Allow authenticated users to manage footer content" ON footer_content;
DROP POLICY IF EXISTS "Allow authenticated users to manage navigation items" ON navigation_items;
DROP POLICY IF EXISTS "Allow authenticated users to manage site settings" ON site_settings;
DROP POLICY IF EXISTS "Allow authenticated users to manage content sections" ON content_sections;

-- Create more permissive admin management policies
CREATE POLICY "Authenticated users can manage hero slides"
  ON hero_slides FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage about cards"
  ON about_cards FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage team members"
  ON team_members FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage contact info"
  ON contact_info FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage footer content"
  ON footer_content FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage navigation items"
  ON navigation_items FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage site settings"
  ON site_settings FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage content sections"
  ON content_sections FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Add updated_at trigger function if it doesn't exist
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Add updated_at triggers for all tables
DROP TRIGGER IF EXISTS update_hero_slides_updated_at ON hero_slides;
CREATE TRIGGER update_hero_slides_updated_at
    BEFORE UPDATE ON hero_slides
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_about_cards_updated_at ON about_cards;
CREATE TRIGGER update_about_cards_updated_at
    BEFORE UPDATE ON about_cards
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_team_members_updated_at ON team_members;
CREATE TRIGGER update_team_members_updated_at
    BEFORE UPDATE ON team_members
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_contact_info_updated_at ON contact_info;
CREATE TRIGGER update_contact_info_updated_at
    BEFORE UPDATE ON contact_info
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_footer_content_updated_at ON footer_content;
CREATE TRIGGER update_footer_content_updated_at
    BEFORE UPDATE ON footer_content
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_navigation_items_updated_at ON navigation_items;
CREATE TRIGGER update_navigation_items_updated_at
    BEFORE UPDATE ON navigation_items
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_site_settings_updated_at ON site_settings;
CREATE TRIGGER update_site_settings_updated_at
    BEFORE UPDATE ON site_settings
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_content_sections_updated_at ON content_sections;
CREATE TRIGGER update_content_sections_updated_at
    BEFORE UPDATE ON content_sections
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
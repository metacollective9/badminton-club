/*
  # Create page sections management table

  1. New Tables
    - `page_sections`
      - `id` (uuid, primary key)
      - `page_name` (text) - 'homepage', 'events', etc.
      - `section_type` (text) - 'hero', 'event-times', 'about', 'events', 'team', 'contact'
      - `section_title` (text) - Display title for the section
      - `sort_order` (integer) - Order of sections on the page
      - `is_active` (boolean) - Whether section is visible
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `page_sections` table
    - Add policy for public read access to active sections
    - Add policy for authenticated users to manage sections

  3. Default Data
    - Insert default homepage sections in current order
*/

CREATE TABLE IF NOT EXISTS page_sections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_name text NOT NULL,
  section_type text NOT NULL,
  section_title text NOT NULL,
  sort_order integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(page_name, section_type)
);

ALTER TABLE page_sections ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to active page sections"
  ON page_sections
  FOR SELECT
  TO public
  USING (is_active = true);

CREATE POLICY "Authenticated users can manage page sections"
  ON page_sections
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE TRIGGER update_page_sections_updated_at
  BEFORE UPDATE ON page_sections
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Insert default homepage sections in current order
INSERT INTO page_sections (page_name, section_type, section_title, sort_order, is_active) VALUES
('homepage', 'hero', 'Hero Section', 1, true),
('homepage', 'about', 'About the Club', 2, true),
('homepage', 'events', 'Featured Events', 3, true),
('homepage', 'team', 'Our Team', 4, true),
('homepage', 'contact', 'Contact Us', 5, true);
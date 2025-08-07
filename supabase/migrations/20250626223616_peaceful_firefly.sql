/*
  # Create site_content table

  1. New Tables
    - `site_content`
      - `id` (uuid, primary key)
      - `key` (text, unique) - identifier for content pieces
      - `value` (text) - the actual content value
      - `is_active` (boolean) - whether content is active/visible
      - `sort_order` (integer) - for ordering content items
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `site_content` table
    - Add policy for public read access to active content
    - Add policy for authenticated users to manage content

  3. Sample Data
    - Insert some initial site content for the template website
*/

CREATE TABLE IF NOT EXISTS site_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  value text,
  is_active boolean DEFAULT true,
  sort_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE site_content ENABLE ROW LEVEL SECURITY;

-- Allow public read access to active content
CREATE POLICY "Allow public read access to active content"
  ON site_content
  FOR SELECT
  USING (is_active = true);

-- Allow authenticated users to manage all content
CREATE POLICY "Allow authenticated users to manage content"
  ON site_content
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Insert some initial site content
INSERT INTO site_content (key, value, is_active, sort_order) VALUES
  ('hero_title', 'Welcome to Our Sports Club', true, 1),
  ('hero_subtitle', 'A place for fitness, fun, and community', true, 2),
  ('club_name', 'Downtown Sports Club', true, 3),
  ('club_address', '123 Sports Avenue, Your City, State 12345', true, 4),
  ('club_phone', '(555) 123-4567', true, 5),
  ('club_email', 'info@sportsclub.org', true, 6)
ON CONFLICT (key) DO NOTHING;
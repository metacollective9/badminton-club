/*
  # Create events table

  1. New Tables
    - `events`
      - `id` (uuid, primary key)
      - `title` (text, required)
      - `description` (text, required)
      - `full_description` (text, optional)
      - `date` (date, required)
      - `time` (text, required)
      - `location` (text, required)
      - `category` (text, default 'Community')
      - `image_url` (text, optional)
      - `attendees` (integer, optional)
      - `requirements` (text array, default empty)
      - `contact` (text, optional)
      - `is_active` (boolean, default true)
      - `sort_order` (integer, default 0)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `events` table
    - Add policy for public read access to active events
    - Add policy for authenticated users to manage all events

  3. Triggers
    - Add trigger to automatically update `updated_at` column
*/

CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  full_description text,
  date date NOT NULL,
  time text NOT NULL,
  location text NOT NULL,
  category text NOT NULL DEFAULT 'Community',
  image_url text,
  attendees integer,
  requirements text[] DEFAULT '{}',
  contact text,
  is_active boolean DEFAULT true,
  sort_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to active events"
  ON events
  FOR SELECT
  TO public
  USING (is_active = true);

CREATE POLICY "Authenticated users can manage events"
  ON events
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE TRIGGER update_events_updated_at
  BEFORE UPDATE ON events
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
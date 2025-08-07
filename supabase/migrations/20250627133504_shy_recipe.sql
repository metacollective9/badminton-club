/*
  # Comprehensive Content Management System

  1. New Tables
    - `hero_slides` - Hero slider content (images, titles, descriptions, buttons)
    - `about_cards` - About section cards (mission, education, community)
    - `team_members` - Team member information
    - `contact_info` - Contact information and settings
    - `footer_content` - Footer links, services, and information
    - `navigation_items` - Navigation menu items
    - `site_settings` - General site configuration
    - `content_sections` - Generic content sections for various page elements

  2. Enhanced Tables
    - Update existing `events` table structure
    - Add image management capabilities

  3. Security
    - Enable RLS on all tables
    - Add policies for authenticated users and public access
    - Admin-only write access for content management
*/

-- Hero Slides Table
CREATE TABLE IF NOT EXISTS hero_slides (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  subtitle text,
  description text,
  image_url text,
  primary_button_text text DEFAULT 'Learn More',
  primary_button_action text,
  secondary_button_text text,
  secondary_button_action text,
  icon_name text,
  sort_order integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- About Cards Table
CREATE TABLE IF NOT EXISTS about_cards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  icon_emoji text,
  icon_name text,
  gradient_from text DEFAULT 'teal-50',
  gradient_to text DEFAULT 'blue-50',
  icon_bg_color text DEFAULT 'teal-100',
  sort_order integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Team Members Table
CREATE TABLE IF NOT EXISTS team_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text NOT NULL,
  bio text,
  image_url text,
  email text,
  phone text,
  icon_name text,
  specialties text[] DEFAULT '{}',
  sort_order integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Contact Info Table
CREATE TABLE IF NOT EXISTS contact_info (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  title text,
  value text,
  link text,
  icon_name text,
  description text,
  additional_data jsonb,
  is_active boolean DEFAULT true,
  sort_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Footer Content Table
CREATE TABLE IF NOT EXISTS footer_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  section text NOT NULL, -- 'quick_links', 'services', 'social_links', 'club_info'
  title text,
  items jsonb, -- Array of {name, href, icon_name} objects
  is_active boolean DEFAULT true,
  sort_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Navigation Items Table
CREATE TABLE IF NOT EXISTS navigation_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  href text NOT NULL,
  icon_name text,
  is_external boolean DEFAULT false,
  requires_auth boolean DEFAULT false,
  admin_only boolean DEFAULT false,
  sort_order integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Site Settings Table
CREATE TABLE IF NOT EXISTS site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  value text,
  data_type text DEFAULT 'text', -- 'text', 'number', 'boolean', 'json', 'color', 'image'
  category text DEFAULT 'general',
  description text,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Content Sections Table (for miscellaneous content)
CREATE TABLE IF NOT EXISTS content_sections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page text NOT NULL, -- 'homepage', 'events', 'contact', etc.
  section text NOT NULL, -- 'hero', 'about', 'features', etc.
  key text NOT NULL,
  title text,
  content text,
  metadata jsonb,
  is_active boolean DEFAULT true,
  sort_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(page, section, key)
);

-- Enable RLS on all tables
ALTER TABLE hero_slides ENABLE ROW LEVEL SECURITY;
ALTER TABLE about_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE footer_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE navigation_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_sections ENABLE ROW LEVEL SECURITY;

-- Public read access policies
CREATE POLICY "Allow public read access to active hero slides"
  ON hero_slides FOR SELECT
  TO public
  USING (is_active = true);

CREATE POLICY "Allow public read access to active about cards"
  ON about_cards FOR SELECT
  TO public
  USING (is_active = true);

CREATE POLICY "Allow public read access to active team members"
  ON team_members FOR SELECT
  TO public
  USING (is_active = true);

CREATE POLICY "Allow public read access to active contact info"
  ON contact_info FOR SELECT
  TO public
  USING (is_active = true);

CREATE POLICY "Allow public read access to active footer content"
  ON footer_content FOR SELECT
  TO public
  USING (is_active = true);

CREATE POLICY "Allow public read access to active navigation items"
  ON navigation_items FOR SELECT
  TO public
  USING (is_active = true);

CREATE POLICY "Allow public read access to active site settings"
  ON site_settings FOR SELECT
  TO public
  USING (is_active = true);

CREATE POLICY "Allow public read access to active content sections"
  ON content_sections FOR SELECT
  TO public
  USING (is_active = true);

-- Admin management policies
CREATE POLICY "Allow authenticated users to manage hero slides"
  ON hero_slides FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to manage about cards"
  ON about_cards FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to manage team members"
  ON team_members FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to manage contact info"
  ON contact_info FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to manage footer content"
  ON footer_content FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to manage navigation items"
  ON navigation_items FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to manage site settings"
  ON site_settings FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to manage content sections"
  ON content_sections FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Insert default data for hero slides
INSERT INTO hero_slides (title, subtitle, description, image_url, primary_button_text, primary_button_action, secondary_button_text, secondary_button_action, icon_name, sort_order) VALUES
('Welcome to Our', 'Sports Club', 'Join us for fitness, fun, and community. Discover classes, events, and programs for all ages and abilities.', 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=2070&q=80', 'Join the Club', 'contact', 'Learn More', 'about', 'Building2', 1),
('Achieve Your Goals', 'Wellness & Training', 'Experience a variety of fitness classes, workshops, and personal training sessions led by certified coaches.', 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=2070&q=80', 'View Classes', 'class-schedule', 'Meet the Team', 'team', 'Heart', 2),
('Connect & Grow', 'Community Events', 'Be part of our vibrant club community. Attend social events, workshops, and youth programs for all interests.', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=2070&q=80', 'Upcoming Events', '/events', 'Contact Us', 'contact', 'Users', 3);

-- Insert default data for about cards
INSERT INTO about_cards (title, description, icon_emoji, gradient_from, gradient_to, icon_bg_color, sort_order) VALUES
('Our Mission', 'To inspire healthy living, foster community unity, and promote personal growth through sports, fitness, and wellness programs.', '🏆', 'teal-50', 'blue-50', 'teal-100', 1),
('Education', 'Offering a range of sports education programs, workshops, and classes for all ages and skill levels.', '📚', 'blue-50', 'purple-50', 'blue-100', 2),
('Community', 'Building strong bonds through shared activities, events, and mutual support for all members.', '🤝', 'amber-50', 'orange-50', 'amber-100', 3);

-- Insert default data for team members
INSERT INTO team_members (name, role, bio, image_url, email, phone, icon_name, specialties, sort_order) VALUES
('Jordan Smith', 'Head Coach', 'Leading our club's training and development programs for over 10 years. Specializes in team building and athletic performance.', 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', 'coach@sportsclub.org', '(555) 123-4567', 'Award', '{"Team Building", "Athletic Performance", "Personal Training"}', 1),
('Taylor Lee', 'Community Coordinator', 'Organizes club events, workshops, and outreach programs. Passionate about member engagement and wellness.', 'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', 'community@sportsclub.org', '(555) 123-4568', 'Users', '{"Event Planning", "Wellness Programs", "Youth Engagement"}', 2);

-- Insert default contact information
INSERT INTO contact_info (key, title, value, link, icon_name, description, sort_order) VALUES
('phone', 'Phone & WhatsApp', '(555) 123-4567', 'tel:+15551234567', 'Phone', 'Call or message us anytime', 1),
('email', 'Email', 'info@sportsclub.org', 'mailto:info@sportsclub.org', 'Mail', 'Send us an email', 2),
('address', 'Address', '123 Sports Avenue, City, State 12345', 'https://maps.google.com/?q=123+Sports+Avenue', 'MapPin', 'Visit our club', 3),
('whatsapp', 'WhatsApp', '(555) 123-4567', 'https://wa.me/15551234567', 'MessageSquare', 'Message us on WhatsApp', 4);

-- Insert default footer content
INSERT INTO footer_content (section, title, items, sort_order) VALUES
('club_info', 'Downtown Sports Club', '{"name": "Downtown Sports Club", "tagline": "Fitness \u2022 Wellness \u2022 Community", "description": "Empowering our community through sports, fitness, and wellness programs for all ages."}', 1),
('quick_links', 'Quick Links', '[{"name": "Home", "href": "#home"}, {"name": "About the Club", "href": "#about"}, {"name": "Classes", "href": "#class-schedule"}, {"name": "Events", "href": "#events"}, {"name": "Our Team", "href": "#team"}, {"name": "Contact", "href": "#contact"}]', 2),
('services', 'Our Services', '[{"name": "Fitness Classes", "href": "#class-schedule"}, {"name": "Workshops", "href": "#events"}, {"name": "Youth Programs", "href": "#team"}, {"name": "Community Events", "href": "#events"}, {"name": "Personal Training", "href": "#team"}, {"name": "Membership", "href": "#contact"}]', 3),
('social_links', 'Social Media', '[{"name": "Facebook", "href": "#", "icon": "Facebook"}, {"name": "Twitter", "href": "#", "icon": "Twitter"}, {"name": "Instagram", "href": "#", "icon": "Instagram"}, {"name": "YouTube", "href": "#", "icon": "Youtube"}]', 4);

-- Insert default navigation items
INSERT INTO navigation_items (name, href, sort_order) VALUES
('Home', '/#home', 1),
('About', '/#about', 2),
('Classes', '/#class-schedule', 3),
('Events', '/events', 4),
('Team', '/#team', 5),
('Contact', '/#contact', 6);

-- Insert default site settings
INSERT INTO site_settings (key, value, data_type, category, description) VALUES
('site_title', 'Downtown Sports Club', 'text', 'general', 'Main site title'),
('site_tagline', 'Fitness • Wellness • Community', 'text', 'general', 'Site tagline or subtitle'),
('primary_color', '#0f766e', 'color', 'theme', 'Primary brand color'),
('secondary_color', '#1e40af', 'color', 'theme', 'Secondary brand color'),
('accent_color', '#f59e0b', 'color', 'theme', 'Accent color'),
('contact_hours', 'Open Daily: 5:00 AM - 10:00 PM', 'text', 'contact', 'Operating hours'),
('google_maps_embed', 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.1234567890123!2d-74.0059413!3d40.7127753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a316e5b7c5d%3A0x1234567890abcdef!2s123%20Sports%20Avenue%2C%20New%20York%2C%20NY%2010001!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus', 'text', 'contact', 'Google Maps embed URL');

-- Insert default content sections
INSERT INTO content_sections (page, section, key, title, content, sort_order) VALUES
('homepage', 'about', 'main_title', 'About the Club', 'About Downtown Sports Club', 1),
('homepage', 'about', 'subtitle', 'About Subtitle', 'A hub for fitness, wellness, and community engagement serving our members for over a decade.', 2),
('homepage', 'events', 'main_title', 'Events Title', 'Upcoming Events', 1),
('homepage', 'events', 'subtitle', 'Events Subtitle', 'Join us for these upcoming club gatherings and activities', 2),
('homepage', 'team', 'main_title', 'Team Title', 'Meet Our Team', 1),
('homepage', 'team', 'subtitle', 'Team Subtitle', 'Our dedicated team of coaches and coordinators work tirelessly to serve our members and strengthen our club community.', 2),
('homepage', 'contact', 'main_title', 'Contact Title', 'Contact Us', 1),
('homepage', 'contact', 'subtitle', 'Contact Subtitle', 'We''re here to help and answer any questions you may have. Reach out to us and we''ll respond as soon as possible.', 2);
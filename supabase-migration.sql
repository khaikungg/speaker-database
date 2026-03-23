-- Speaker Database Migration Script
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Speakers table
CREATE TABLE IF NOT EXISTS speakers (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  title TEXT,
  company TEXT,
  bio TEXT,
  photo_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Events table
CREATE TABLE IF NOT EXISTS events (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  date DATE,
  location TEXT,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Sessions table
CREATE TABLE IF NOT EXISTS sessions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  speaker_id UUID REFERENCES speakers(id) ON DELETE CASCADE,
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  topic TEXT NOT NULL,
  category TEXT,
  description TEXT,
  agenda_image_url TEXT,
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Coming Events table
CREATE TABLE IF NOT EXISTS coming_events (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  date DATE,
  location TEXT,
  description TEXT,
  website_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_sessions_speaker_id ON sessions(speaker_id);
CREATE INDEX IF NOT EXISTS idx_sessions_event_id ON sessions(event_id);
CREATE INDEX IF NOT EXISTS idx_sessions_category ON sessions(category);
CREATE INDEX IF NOT EXISTS idx_sessions_is_published ON sessions(is_published);
CREATE INDEX IF NOT EXISTS idx_coming_events_date ON coming_events(date);

-- Enable Row Level Security
ALTER TABLE speakers ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE coming_events ENABLE ROW LEVEL SECURITY;

-- Public read policies
CREATE POLICY "Public read speakers" ON speakers FOR SELECT USING (true);
CREATE POLICY "Public read events" ON events FOR SELECT USING (true);
CREATE POLICY "Public read published sessions" ON sessions FOR SELECT USING (is_published = true);
CREATE POLICY "Public read coming_events" ON coming_events FOR SELECT USING (true);

-- Service role full access (for admin operations via service role key)
CREATE POLICY "Service role full access speakers" ON speakers FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access events" ON events FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access sessions" ON sessions FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access coming_events" ON coming_events FOR ALL USING (auth.role() = 'service_role');

-- Create storage bucket for images
INSERT INTO storage.buckets (id, name, public) VALUES ('agenda-images', 'agenda-images', true)
ON CONFLICT DO NOTHING;
INSERT INTO storage.buckets (id, name, public) VALUES ('speaker-photos', 'speaker-photos', true)
ON CONFLICT DO NOTHING;

-- Storage policies
CREATE POLICY "Public read agenda images" ON storage.objects FOR SELECT USING (bucket_id = 'agenda-images');
CREATE POLICY "Public read speaker photos" ON storage.objects FOR SELECT USING (bucket_id = 'speaker-photos');
CREATE POLICY "Service upload agenda images" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'agenda-images');
CREATE POLICY "Service upload speaker photos" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'speaker-photos');

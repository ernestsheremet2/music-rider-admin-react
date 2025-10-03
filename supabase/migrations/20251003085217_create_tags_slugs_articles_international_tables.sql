/*
  # Create Tags, Slugs, Article, and International tables

  1. New Tables
    - `tags`
      - `id` (uuid, primary key)
      - `name` (text, unique) - Tag name
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
    
    - `slugs`
      - `id` (uuid, primary key)
      - `slug` (text, unique) - URL-friendly slug
      - `title` (text) - Display title
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
    
    - `articles`
      - `id` (uuid, primary key)
      - `title` (text) - Article title
      - `content` (text) - Article content
      - `slug_id` (uuid, foreign key to slugs)
      - `published` (boolean) - Publication status
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
    
    - `international`
      - `id` (uuid, primary key)
      - `key` (text) - Translation key
      - `locale` (text) - Language code (e.g., 'en', 'es', 'fr')
      - `value` (text) - Translated text
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for public access (matching equipment table pattern)
*/

-- Create tags table
CREATE TABLE IF NOT EXISTS tags (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE tags ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public users can read tags"
  ON tags FOR SELECT TO anon USING (true);

CREATE POLICY "Public users can insert tags"
  ON tags FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "Public users can update tags"
  ON tags FOR UPDATE TO anon USING (true) WITH CHECK (true);

CREATE POLICY "Public users can delete tags"
  ON tags FOR DELETE TO anon USING (true);

-- Create slugs table
CREATE TABLE IF NOT EXISTS slugs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE slugs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public users can read slugs"
  ON slugs FOR SELECT TO anon USING (true);

CREATE POLICY "Public users can insert slugs"
  ON slugs FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "Public users can update slugs"
  ON slugs FOR UPDATE TO anon USING (true) WITH CHECK (true);

CREATE POLICY "Public users can delete slugs"
  ON slugs FOR DELETE TO anon USING (true);

-- Create articles table
CREATE TABLE IF NOT EXISTS articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text DEFAULT '',
  slug_id uuid REFERENCES slugs(id) ON DELETE SET NULL,
  published boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE articles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public users can read articles"
  ON articles FOR SELECT TO anon USING (true);

CREATE POLICY "Public users can insert articles"
  ON articles FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "Public users can update articles"
  ON articles FOR UPDATE TO anon USING (true) WITH CHECK (true);

CREATE POLICY "Public users can delete articles"
  ON articles FOR DELETE TO anon USING (true);

-- Create international table
CREATE TABLE IF NOT EXISTS international (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text NOT NULL,
  locale text NOT NULL,
  value text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(key, locale)
);

ALTER TABLE international ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public users can read international"
  ON international FOR SELECT TO anon USING (true);

CREATE POLICY "Public users can insert international"
  ON international FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "Public users can update international"
  ON international FOR UPDATE TO anon USING (true) WITH CHECK (true);

CREATE POLICY "Public users can delete international"
  ON international FOR DELETE TO anon USING (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_articles_slug_id ON articles(slug_id);
CREATE INDEX IF NOT EXISTS idx_international_key ON international(key);
CREATE INDEX IF NOT EXISTS idx_international_locale ON international(locale);
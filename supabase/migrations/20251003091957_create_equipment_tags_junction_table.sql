/*
  # Create equipment_tags junction table

  1. New Tables
    - `equipment_tags`
      - `id` (uuid, primary key)
      - `equipment_id` (uuid, foreign key to equipment)
      - `tag_id` (uuid, foreign key to tags)
      - `created_at` (timestamptz)

  2. Changes
    - Add unique constraint on (equipment_id, tag_id) to prevent duplicates

  3. Security
    - Enable RLS on equipment_tags table
    - Add policies for public access (matching equipment table pattern)

  4. Notes
    - This junction table enables many-to-many relationship between equipment and tags
    - Each equipment item can have multiple tags
    - Each tag can be associated with multiple equipment items
*/

-- Create equipment_tags junction table
CREATE TABLE IF NOT EXISTS equipment_tags (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  equipment_id uuid NOT NULL REFERENCES equipment(id) ON DELETE CASCADE,
  tag_id uuid NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(equipment_id, tag_id)
);

ALTER TABLE equipment_tags ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public users can read equipment_tags"
  ON equipment_tags FOR SELECT TO anon USING (true);

CREATE POLICY "Public users can insert equipment_tags"
  ON equipment_tags FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "Public users can update equipment_tags"
  ON equipment_tags FOR UPDATE TO anon USING (true) WITH CHECK (true);

CREATE POLICY "Public users can delete equipment_tags"
  ON equipment_tags FOR DELETE TO anon USING (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_equipment_tags_equipment_id ON equipment_tags(equipment_id);
CREATE INDEX IF NOT EXISTS idx_equipment_tags_tag_id ON equipment_tags(tag_id);
/*
  # Create equipment table

  1. New Tables
    - `equipment`
      - `id` (uuid, primary key) - Unique identifier for each equipment
      - `name` (text, not null) - Equipment name
      - `descr` (text) - Equipment description
  - `picture` (text) - URL or path to equipment picture
  - `category_id` (uuid, foreign key to categories)
      - `inputs` (integer, default 0) - Number of input connections
      - `outputs` (integer, default 0) - Number of output connections
      - `created_at` (timestamptz) - Timestamp when equipment was created
      - `updated_at` (timestamptz) - Timestamp when equipment was last updated

  2. Security
    - Enable RLS on `equipment` table
    - Add policy for authenticated users to read all equipment
    - Add policy for authenticated users to insert equipment
    - Add policy for authenticated users to update equipment
    - Add policy for authenticated users to delete equipment
*/

CREATE TABLE IF NOT EXISTS equipment (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  descr text,
  picture text,
  inputs integer DEFAULT 0,
  outputs integer DEFAULT 0,
  category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE equipment ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can read equipment"
  ON equipment
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert equipment"
  ON equipment
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update equipment"
  ON equipment
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete equipment"
  ON equipment
  FOR DELETE
  TO authenticated
  USING (true);

-- Create function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to call the function
CREATE TRIGGER update_equipment_updated_at
  BEFORE UPDATE ON equipment
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
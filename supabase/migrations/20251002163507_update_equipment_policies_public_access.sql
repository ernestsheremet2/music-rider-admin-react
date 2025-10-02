/*
  # Update equipment table policies for public access

  1. Changes
    - Drop existing authenticated-only policies
    - Add new policies allowing public (anon) access
    - This enables the admin panel to work without authentication

  2. Security Note
    - This allows anyone to view, create, update, and delete equipment
    - Suitable for internal admin panels or development
    - For production, consider adding authentication
*/

-- Drop existing policies
DROP POLICY IF EXISTS "Authenticated users can read equipment" ON equipment;
DROP POLICY IF EXISTS "Authenticated users can insert equipment" ON equipment;
DROP POLICY IF EXISTS "Authenticated users can update equipment" ON equipment;
DROP POLICY IF EXISTS "Authenticated users can delete equipment" ON equipment;

-- Create new public policies
CREATE POLICY "Public users can read equipment"
  ON equipment
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Public users can insert equipment"
  ON equipment
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Public users can update equipment"
  ON equipment
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Public users can delete equipment"
  ON equipment
  FOR DELETE
  TO anon
  USING (true);
-- Drop existing policies for anon users and create new ones for authenticated users

-- Tags table policies
DROP POLICY IF EXISTS "Public users can read tags" ON tags;
DROP POLICY IF EXISTS "Public users can insert tags" ON tags;
DROP POLICY IF EXISTS "Public users can update tags" ON tags;
DROP POLICY IF EXISTS "Public users can delete tags" ON tags;

CREATE POLICY "Authenticated users can read tags"
  ON tags FOR SELECT TO authenticated USING (true);

CREATE POLICY "Authenticated users can modify tags"
  ON tags FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Categories table policies
DROP POLICY IF EXISTS "Public users can read categories" ON categories;
DROP POLICY IF EXISTS "Public users can insert categories" ON categories;
DROP POLICY IF EXISTS "Public users can update categories" ON categories;
DROP POLICY IF EXISTS "Public users can delete categories" ON categories;

CREATE POLICY "Authenticated users can read categories"
  ON categories FOR SELECT TO authenticated USING (true);

CREATE POLICY "Authenticated users can modify categories"
  ON categories FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Articles table policies
DROP POLICY IF EXISTS "Public users can read articles" ON articles;
DROP POLICY IF EXISTS "Public users can insert articles" ON articles;
DROP POLICY IF EXISTS "Public users can update articles" ON articles;
DROP POLICY IF EXISTS "Public users can delete articles" ON articles;

CREATE POLICY "Authenticated users can read articles"
  ON articles FOR SELECT TO authenticated USING (true);

CREATE POLICY "Authenticated users can modify articles"
  ON articles FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- International table policies
DROP POLICY IF EXISTS "Public users can read international" ON international;
DROP POLICY IF EXISTS "Public users can insert international" ON international;
DROP POLICY IF EXISTS "Public users can update international" ON international;
DROP POLICY IF EXISTS "Public users can delete international" ON international;

CREATE POLICY "Authenticated users can read international"
  ON international FOR SELECT TO authenticated USING (true);

CREATE POLICY "Authenticated users can modify international"
  ON international FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Equipment table policies (just in case they were set incorrectly)
DROP POLICY IF EXISTS "Public users can read equipment" ON equipment;
DROP POLICY IF EXISTS "Public users can insert equipment" ON equipment;
DROP POLICY IF EXISTS "Public users can update equipment" ON equipment;
DROP POLICY IF EXISTS "Public users can delete equipment" ON equipment;

CREATE POLICY "Authenticated users can read equipment"
  ON equipment FOR SELECT TO authenticated USING (true);

CREATE POLICY "Authenticated users can modify equipment"
  ON equipment FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Equipment tags junction table policies
DROP POLICY IF EXISTS "Public users can read equipment_tags" ON equipment_tags;
DROP POLICY IF EXISTS "Public users can insert equipment_tags" ON equipment_tags;
DROP POLICY IF EXISTS "Public users can update equipment_tags" ON equipment_tags;
DROP POLICY IF EXISTS "Public users can delete equipment_tags" ON equipment_tags;

CREATE POLICY "Authenticated users can read equipment_tags"
  ON equipment_tags FOR SELECT TO authenticated USING (true);

CREATE POLICY "Authenticated users can modify equipment_tags"
  ON equipment_tags FOR ALL TO authenticated USING (true) WITH CHECK (true);
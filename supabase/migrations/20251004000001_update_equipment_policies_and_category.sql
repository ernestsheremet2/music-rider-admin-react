-- Update equipment table RLS policies for public access
DROP POLICY IF EXISTS "Authenticated users can read equipment" ON equipment;
DROP POLICY IF EXISTS "Authenticated users can insert equipment" ON equipment;
DROP POLICY IF EXISTS "Authenticated users can update equipment" ON equipment;
DROP POLICY IF EXISTS "Authenticated users can delete equipment" ON equipment;

CREATE POLICY "Public users can read equipment"
  ON equipment FOR SELECT TO anon USING (true);

CREATE POLICY "Public users can insert equipment"
  ON equipment FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "Public users can update equipment"
  ON equipment FOR UPDATE TO anon USING (true) WITH CHECK (true);

CREATE POLICY "Public users can delete equipment"
  ON equipment FOR DELETE TO anon USING (true);

-- Ensure category_id column exists and references categories table
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 
        FROM information_schema.columns 
        WHERE table_name = 'equipment' 
        AND column_name = 'category_id'
    ) THEN
        ALTER TABLE equipment 
        ADD COLUMN category_id uuid REFERENCES categories(id) ON DELETE SET NULL;
    END IF;
END $$;
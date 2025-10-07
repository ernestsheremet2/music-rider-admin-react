-- Drop policies first since they depend on the table
DROP POLICY IF EXISTS "Authenticated users can read categories" ON categories;
DROP POLICY IF EXISTS "Authenticated users can modify categories" ON categories;

-- Drop foreign key constraint next
ALTER TABLE equipment
DROP CONSTRAINT IF EXISTS equipment_category_id_fkey;

-- Remove category_id column from equipment table
ALTER TABLE equipment
DROP COLUMN IF EXISTS category_id;

-- Finally drop the categories table
DROP TABLE IF EXISTS categories;
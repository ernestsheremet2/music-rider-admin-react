/*
  # Add picture field to equipment table

  1. Changes
    - Add `picture` column to equipment table
      - Type: text (to store base64-encoded image data)
      - Nullable: yes (pictures are optional)
      - Default: null

  2. Notes
    - The picture field will store base64-encoded image data
    - This allows storing images directly in the database
    - Images can be displayed using data URLs in img tags
*/

-- Add picture column to equipment table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'equipment' AND column_name = 'picture'
  ) THEN
    ALTER TABLE equipment ADD COLUMN picture text DEFAULT null;
  END IF;
END $$;

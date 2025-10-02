/*
  # Change picture column to icon

  1. Changes
    - Rename `picture` column to `icon` in equipment table
    - The column will store icon names from lucide-react instead of image URLs

  2. Notes
    - Existing data will be preserved but will need to be updated manually
    - Icon names should match lucide-react icon names (e.g., 'Monitor', 'Headphones', 'Mic')
*/

ALTER TABLE equipment 
RENAME COLUMN picture TO icon;
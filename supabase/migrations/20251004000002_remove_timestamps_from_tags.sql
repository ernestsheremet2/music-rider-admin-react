-- Remove timestamp columns from tags table
ALTER TABLE tags 
DROP COLUMN created_at,
DROP COLUMN updated_at;
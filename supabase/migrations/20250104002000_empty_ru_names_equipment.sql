-- Update all equipment names to set Russian (ru) names to empty strings
-- This migration will preserve English names and set Russian names to empty

UPDATE equipment 
SET name = jsonb_set(
  COALESCE(name::jsonb, '{}'::jsonb),
  '{ru}',
  '""'::jsonb
)
WHERE name IS NOT NULL;

-- Handle cases where name might be a string (legacy format)
-- Convert string names to proper JSON format with empty Russian
UPDATE equipment 
SET name = jsonb_build_object(
  'en', COALESCE(name::text, ''),
  'ru', ''
)
WHERE name IS NOT NULL 
  AND jsonb_typeof(name::jsonb) = 'string';

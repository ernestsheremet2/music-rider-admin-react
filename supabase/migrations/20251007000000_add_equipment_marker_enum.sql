-- Create equipment_marker enum type
CREATE TYPE equipment_marker AS ENUM (
  'instrument',
  'device',
  'monitor',
  'signal',
  'extra',
  'stand',
  'connector'
);

-- Add marker column to equipment table
ALTER TABLE equipment 
ADD COLUMN marker equipment_marker NOT NULL DEFAULT 'extra';

-- Add comment to explain the marker field
COMMENT ON COLUMN equipment.marker IS 'Categorizes equipment by its primary function or type';

-- RLS policies will automatically apply to the new column, no need to alter them
-- The existing policies are:
-- "Authenticated users can read equipment"
-- "Authenticated users can modify equipment"
-- Update connection_type enum with new values
DROP TYPE IF EXISTS connection_type CASCADE;

CREATE TYPE connection_type AS ENUM (
  'xlrMale',
  'xlrFemale',
  'jackMale',
  'jackFemale',
  'miniJackMale',
  'miniJackFemale',
  'rcaMale',
  'rcaFemale'
);

-- Backup existing data
CREATE TABLE equipment_inputs_backup AS
SELECT id, inputs, outputs FROM equipment;

-- Alter equipment table to change inputs and outputs to JSONB
ALTER TABLE equipment
DROP COLUMN inputs,
DROP COLUMN outputs,
ADD COLUMN inputs JSONB NOT NULL DEFAULT '{}',
ADD COLUMN outputs JSONB NOT NULL DEFAULT '{}';

-- Create a function to validate connection structure
CREATE OR REPLACE FUNCTION validate_connection_json(data jsonb)
RETURNS boolean AS $$
BEGIN
  -- Check if it's an object
  IF jsonb_typeof(data) != 'object' THEN
    RETURN false;
  END IF;

  -- Check if all keys are valid connection types
  IF EXISTS (
    SELECT 1 FROM jsonb_object_keys(data) as k
    WHERE k NOT IN (
      'xlrMale', 'xlrFemale', 'jackMale', 'jackFemale',
      'miniJackMale', 'miniJackFemale', 'rcaMale', 'rcaFemale'
    )
  ) THEN
    RETURN false;
  END IF;

  -- Check if all values are non-negative numbers
  IF EXISTS (
    SELECT 1 FROM jsonb_each_text(data)
    WHERE value::numeric < 0 OR NOT value ~ '^[0-9]+$'
  ) THEN
    RETURN false;
  END IF;

  RETURN true;
END;
$$ LANGUAGE plpgsql;

-- Add constraints using the validation function
ALTER TABLE equipment
ADD CONSTRAINT valid_inputs CHECK (validate_connection_json(inputs)),
ADD CONSTRAINT valid_outputs CHECK (validate_connection_json(outputs));

-- Migrate existing data to new structure
UPDATE equipment e
SET 
  inputs = jsonb_build_object('xlrFemale', b.inputs),
  outputs = jsonb_build_object('xlrMale', b.outputs)
FROM equipment_inputs_backup b
WHERE e.id = b.id;

-- Drop backup table
DROP TABLE equipment_inputs_backup;
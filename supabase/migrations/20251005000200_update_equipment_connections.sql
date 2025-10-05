-- First backup the existing inputs/outputs data
CREATE TABLE equipment_inputs_backup AS
SELECT id, inputs, outputs FROM equipment;

-- Alter equipment table to change inputs and outputs to JSONB
ALTER TABLE equipment
DROP COLUMN inputs,
DROP COLUMN outputs,
ADD COLUMN inputs JSONB NOT NULL DEFAULT '{}',
ADD COLUMN outputs JSONB NOT NULL DEFAULT '{}';

-- Create check constraints to ensure proper structure
ALTER TABLE equipment
ADD CONSTRAINT valid_inputs_structure CHECK (
  (inputs IS NULL) OR (
    jsonb_typeof(inputs) = 'object' AND
    (
      SELECT bool_and(
        jsonb_typeof(value) = 'number' AND
        value::text::integer >= 0
      )
      FROM jsonb_each(inputs)
      WHERE key IN (
        'xlrMale', 'xlrFemale',
        'jackMale', 'jackFemale',
        'miniJackMale', 'miniJackFemale',
        'rcaMale', 'rcaFemale'
      )
    )
  )
),
ADD CONSTRAINT valid_outputs_structure CHECK (
  (outputs IS NULL) OR (
    jsonb_typeof(outputs) = 'object' AND
    (
      SELECT bool_and(
        jsonb_typeof(value) = 'number' AND
        value::text::integer >= 0
      )
      FROM jsonb_each(outputs)
      WHERE key IN (
        'xlrMale', 'xlrFemale',
        'jackMale', 'jackFemale',
        'miniJackMale', 'miniJackFemale',
        'rcaMale', 'rcaFemale'
      )
    )
  )
);

-- Migrate existing data to new structure
UPDATE equipment e
SET 
  inputs = jsonb_build_object('xlrFemale', b.inputs),
  outputs = jsonb_build_object('xlrMale', b.outputs)
FROM equipment_inputs_backup b
WHERE e.id = b.id;

-- Drop backup table
DROP TABLE equipment_inputs_backup;
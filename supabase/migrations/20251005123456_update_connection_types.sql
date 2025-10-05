-- Drop existing constraints if they exist
ALTER TABLE equipment DROP CONSTRAINT IF EXISTS valid_inputs;
ALTER TABLE equipment DROP CONSTRAINT IF EXISTS valid_outputs;
ALTER TABLE equipment DROP CONSTRAINT IF EXISTS valid_connection_types;

-- Create connection type enum
DROP TYPE IF EXISTS connection_type;
CREATE TYPE connection_type AS ENUM (
  'xlr',
  'jack',
  'miniJack',
  'rca'
);

-- Convert columns to jsonb directly with a simple conversion
ALTER TABLE equipment 
  ALTER COLUMN inputs SET DEFAULT '{}'::jsonb,
  ALTER COLUMN outputs SET DEFAULT '{}'::jsonb;

UPDATE equipment SET
  inputs = CASE 
    WHEN inputs = 0 OR inputs IS NULL THEN '{}'::jsonb 
    ELSE ('{"xlr": ' || inputs || '}')::jsonb 
  END,
  outputs = CASE 
    WHEN outputs = 0 OR outputs IS NULL THEN '{}'::jsonb 
    ELSE ('{"xlr": ' || outputs || '}')::jsonb 
  END;

ALTER TABLE equipment 
  ALTER COLUMN inputs TYPE jsonb USING inputs::jsonb,
  ALTER COLUMN outputs TYPE jsonb USING outputs::jsonb;

-- Reset all connections to empty objects
UPDATE equipment SET
  inputs = '{}'::jsonb,
  outputs = '{}'::jsonb;

-- Create a trigger function to validate connection types
CREATE OR REPLACE FUNCTION validate_equipment_connections()
RETURNS TRIGGER AS $$
BEGIN
  -- Check inputs
  IF NEW.inputs IS NOT NULL AND NEW.inputs != '{}'::jsonb THEN
    IF jsonb_typeof(NEW.inputs) != 'object' THEN
      RAISE EXCEPTION 'inputs must be a JSON object';
    END IF;
    
    -- Validate each key-value pair
    FOR key_value IN SELECT * FROM jsonb_each(NEW.inputs) LOOP
      IF key_value.key NOT IN ('xlr', 'jack', 'miniJack', 'rca') THEN
        RAISE EXCEPTION 'Invalid connection type: %', key_value.key;
      END IF;
      
      IF (key_value.value::text)::int < 0 THEN
        RAISE EXCEPTION 'Connection count must be non-negative';
      END IF;
    END LOOP;
  END IF;

  -- Check outputs
  IF NEW.outputs IS NOT NULL AND NEW.outputs != '{}'::jsonb THEN
    IF jsonb_typeof(NEW.outputs) != 'object' THEN
      RAISE EXCEPTION 'outputs must be a JSON object';
    END IF;
    
    -- Validate each key-value pair
    FOR key_value IN SELECT * FROM jsonb_each(NEW.outputs) LOOP
      IF key_value.key NOT IN ('xlr', 'jack', 'miniJack', 'rca') THEN
        RAISE EXCEPTION 'Invalid connection type: %', key_value.key;
      END IF;
      
      IF (key_value.value::text)::int < 0 THEN
        RAISE EXCEPTION 'Connection count must be non-negative';
      END IF;
    END LOOP;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create the trigger
DROP TRIGGER IF EXISTS validate_equipment_connections_trigger ON equipment;
CREATE TRIGGER validate_equipment_connections_trigger
  BEFORE INSERT OR UPDATE ON equipment
  FOR EACH ROW
  EXECUTE FUNCTION validate_equipment_connections();
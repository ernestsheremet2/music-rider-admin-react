-- Update connection_type enum with new values
DROP TYPE IF EXISTS connection_type;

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
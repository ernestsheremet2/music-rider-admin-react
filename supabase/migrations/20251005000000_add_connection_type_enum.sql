-- Create connection_type enum
CREATE TYPE connection_type AS ENUM (
  'XLR_MALE',
  'XLR_FEMALE',
  'JACK_MALE',
  'JACK_FEMALE',
  'MINI_JACK_MALE',
  'MINI_JACK_FEMALE',
  'RCA_MALE',
  'RCA_FEMALE'
);
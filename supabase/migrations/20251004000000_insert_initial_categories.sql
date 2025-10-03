-- Insert initial categories
INSERT INTO categories (name) VALUES
  ('equipment'),
  ('microphone'),
  ('stand'),
  ('connector'),
  ('extra'),
  ('monitor')
ON CONFLICT (name) DO NOTHING;
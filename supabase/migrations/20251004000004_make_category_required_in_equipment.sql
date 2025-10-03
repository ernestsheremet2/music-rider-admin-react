-- Make category_id required in equipment table
ALTER TABLE equipment 
ALTER COLUMN category_id SET NOT NULL;
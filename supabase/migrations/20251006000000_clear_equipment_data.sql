-- First delete all equipment_tags due to foreign key constraints
DELETE FROM equipment_tags;

-- Then delete all equipment
DELETE FROM equipment;
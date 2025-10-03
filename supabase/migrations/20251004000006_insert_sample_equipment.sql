-- Insert sample equipment items
WITH selected_categories AS (
  SELECT id, name FROM categories
)
INSERT INTO equipment (name, descr, icon, inputs, outputs, category_id)
SELECT
  equipment_data.name,
  equipment_data.descr,
  equipment_data.icon,
  equipment_data.inputs,
  equipment_data.outputs,
  c.id
FROM (
  VALUES
    ('Shure SM58', 'Professional dynamic vocal microphone', 'Mic', 0, 1, 'microphone'),
    ('Shure Beta 52A', 'Dynamic kick drum microphone', 'Mic', 0, 1, 'microphone'),
    ('AKG C414', 'Multi-pattern condenser microphone', 'Mic', 0, 1, 'microphone'),
    
    ('Behringer X32', 'Digital Mixing Console', 'Sliders', 32, 16, 'equipment'),
    ('Allen & Heath QU-24', 'Digital Mixer', 'Sliders', 24, 12, 'equipment'),
    ('Soundcraft Ui24R', 'Digital Mixer/Interface', 'Sliders', 24, 10, 'equipment'),
    
    ('K&M 210/2', 'Microphone stand with boom arm', 'Component', 0, 0, 'stand'),
    ('Atlas MS-12C', 'Desktop microphone stand', 'Component', 0, 0, 'stand'),
    ('Ultimate JS-MS70', 'Professional mic stand', 'Component', 0, 0, 'stand'),
    
    ('Neutrik NC3MXX', 'Male XLR connector', 'Cable', 1, 1, 'connector'),
    ('Neutrik NC3FXX', 'Female XLR connector', 'Cable', 1, 1, 'connector'),
    ('Neutrik NP3X', '1/4" TRS connector', 'Cable', 1, 1, 'connector'),
    
    ('JBL EON612', 'Powered PA Speaker', 'Speaker', 2, 0, 'monitor'),
    ('QSC K12.2', 'Active loudspeaker', 'Speaker', 2, 0, 'monitor'),
    ('Yamaha DXR12', 'Powered speaker', 'Speaker', 2, 0, 'monitor'),
    
    ('DI Box BSS AR-133', 'Active DI Box', 'Box', 1, 1, 'extra'),
    ('Power Strip', '8-outlet power strip', 'Power', 1, 8, 'extra'),
    ('Audio Interface Focusrite', '2-channel USB interface', 'Computer', 2, 2, 'extra')
  ) AS equipment_data(name, descr, icon, inputs, outputs, category_name)
JOIN selected_categories c ON c.name = equipment_data.category_name;
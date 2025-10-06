-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  name jsonb NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Insert base categories
INSERT INTO categories (name) VALUES
(create_localized_name('Drums', 'Барабаны')),
(create_localized_name('Amplifiers', 'Усилители')),
(create_localized_name('Piano', 'Фортепиано')),
(create_localized_name('Microphones', 'Микрофоны')),
(create_localized_name('DI Boxes', 'Ди-боксы')),
(create_localized_name('Stands', 'Стойки')),
(create_localized_name('Cables', 'Кабели')),
(create_localized_name('Mixer', 'Микшер')),
(create_localized_name('Accessories', 'Аксессуары'))
ON CONFLICT DO NOTHING;

-- Create required tags
INSERT INTO tags (name) VALUES
('drumkit'),
('backline'),
('bass_amp'),
('gtr_amp'),
('piano'),
('mixer'),
('foh'),
('di_box'),
('xlr_out'),
('microphone'),
('dynamic'),
('condensator'),
('stand'),
('cable'),
('xlr_xlr'),
('jack_jack'),
('radio'),
('extra'),
('gtr_stand'),
('key_stand'),
('music_stand')
ON CONFLICT (name) DO NOTHING;

-- Helper function to create localized name JSONB
CREATE OR REPLACE FUNCTION create_localized_name(en TEXT, ru TEXT DEFAULT NULL) 
RETURNS JSONB AS $$
BEGIN
  RETURN jsonb_build_object(
    'en', en,
    'ru', COALESCE(ru, en)
  );
END;
$$ LANGUAGE plpgsql;

-- Helper function to create equipment record and return its ID
CREATE OR REPLACE FUNCTION create_equipment(
  p_name TEXT[],
  p_category_name TEXT,  -- This should match the name->en from categories table
  p_descr TEXT DEFAULT NULL,
  p_picture TEXT DEFAULT NULL,
  p_inputs TEXT[] DEFAULT NULL,
  p_outputs TEXT[] DEFAULT NULL
) RETURNS uuid AS $$
DECLARE
  v_id uuid;
  v_category_id uuid;
BEGIN
  -- Get category ID by English name
  SELECT id INTO v_category_id
  FROM categories
  WHERE name->>'en' = p_category_name
  LIMIT 1;

  IF v_category_id IS NULL THEN
    RAISE EXCEPTION 'Category not found: %', p_category_name;
  END IF;

  INSERT INTO equipment (name, category_id, descr, picture, inputs, outputs)
  VALUES (
    create_localized_name(
      p_name[1],  -- English name
      CASE WHEN array_length(p_name, 1) > 1 THEN p_name[2] ELSE NULL END  -- Russian name if provided
    ),
    v_category_id,
    p_descr,
    p_picture,
    COALESCE(to_jsonb(p_inputs), '[]'::jsonb),
    COALESCE(to_jsonb(p_outputs), '[]'::jsonb)
  )
  RETURNING id INTO v_id;
  
  RETURN v_id;
END;
$$ LANGUAGE plpgsql;

-- Helper function to link equipment with tags using tag names
CREATE OR REPLACE FUNCTION link_equipment_tags(
  p_equipment_id uuid,
  p_tag_names TEXT[]
) RETURNS void AS $$
DECLARE
  v_tag_id uuid;
BEGIN
  -- For each tag name
  FOREACH v_tag_id IN ARRAY (
    -- Get tag IDs from the tags table using the provided names
    SELECT id FROM tags 
    WHERE name = ANY(p_tag_names)
  )
  LOOP
    -- Insert the equipment-tag relationship
    INSERT INTO equipment_tags (equipment_id, tag_id)
    VALUES (p_equipment_id, v_tag_id)
    ON CONFLICT (equipment_id, tag_id) DO NOTHING;
  END LOOP;
END;
$$ LANGUAGE plpgsql;

-- Insert equipment data
DO $$ 
DECLARE
  v_id uuid;
BEGIN
  -- Drums
  v_id := create_equipment(
    ARRAY['Drums', 'Ударная установка'],
    'Drums',
    'DW, Pearl. Не Ludwig, не Gretsch',
    'icons.drums'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['drumkit']);

  v_id := create_equipment(
    ARRAY['Kick', 'Бочка'],
    'drumkit',
    '22"/20"'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['drumkit']);
  v_id := create_equipment(
    ARRAY['Rack tom 1', '1 навесной том'],
    'drumkit',
    '10"/12"'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['drumkit']);

  v_id := create_equipment(
    ARRAY['Rack tom 2', '2 навесной том'],
    'drumkit',
    '12"'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['drumkit']);

  v_id := create_equipment(
    ARRAY['Floor tom', 'Напольный том'],
    'drumkit',
    '14"/16"'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['drumkit']);

  v_id := create_equipment(
    ARRAY['Bass amp', 'Басовый комбик'],
    'Amplifiers',
    'Gallien-Krueger, Ampeq, Hartke',
    'https://sheremetrecords.com/musicrider-ionic/img/iid98a5a2ad5885ea4916aedd57f44923a8-4828420-images-thumbsn13',
    ARRAY['jack'],
    ARRAY['acoustic', 'XLR']
  );
  PERFORM link_equipment_tags(v_id, ARRAY['backline', 'bass_amp']);
  v_id := create_equipment(
    ARRAY['Walkabout 1x12 Bass Combo'],
    'Amplifiers',
    'Mesa Boogie',
    'https://sheremetrecords.com/musicrider-ionic/img/iide1c5aac2b5f83dba8492f2ec5cc1e28b-5232029-images-thumbsn13'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['backline', 'bass_amp']);

  v_id := create_equipment(
    ARRAY['Mark V 112 Custom 3'],
    'Mesa Boogie',
    'https://sheremetrecords.com/musicrider-ionic/img/iid315097506c5dbc726bf524159954dd69-5865609-images-thumbsn13'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['backline', 'bass_amp']);

  v_id := create_equipment(
    ARRAY['P410D Powerhouse'],
    'Mesa Boogie',
    'https://sheremetrecords.com/musicrider-ionic/img/iid91c3c9d8c574604ceecf62467dd2013d-4442360-images-thumbsn13'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['backline', 'bass_amp']);

  v_id := create_equipment(
    ARRAY['Express Plus 5:25'],
    'Mesa Boogie',
    'https://sheremetrecords.com/musicrider-ionic/img/iid98a5a2ad5885ea4916aedd57f44923a8-4828420-images-thumbsn13'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['backline', 'bass_amp']);

  v_id := create_equipment(
    ARRAY['RB-112'],
    'Ampeg',
    'https://sheremetrecords.com/musicrider-ionic/img/iid3c058b89b5ae16452a4469f9bfc77849-5235093-images-thumbsn13'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['backline', 'bass_amp']);
  v_id := create_equipment(
    ARRAY['Twin Reverb'],
    'gtr_amp',
    'Fender',
    'https://cdn-icons-png.flaticon.com/512/5759/5759917.png'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['backline', 'gtr_amp']);

  v_id := create_equipment(
    ARRAY['Guitar amp', 'Гитарный комбик'],
    'Amplifiers',
    'ENGL',
    'https://cdn-icons-png.flaticon.com/512/10088/10088112.png'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['backline', 'gtr_amp']);

  v_id := create_equipment(
    ARRAY['Piano', 'Рояль'],
    'Piano',
    'Steinway',
    'https://cdn-icons-png.flaticon.com/512/106/106069.png'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['backline', 'piano']);

  v_id := create_equipment(
    ARRAY['Digital mixing console', 'Цифровой пульт'],
    'Mixer',
    'https://m.media-amazon.com/images/I/81Ep6CKhvOL.jpg'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['mixer', 'foh']);

  -- Microphones
  v_id := create_equipment(
    ARRAY['D.I.Box mono'],
    'DI Boxes',
    NULL,
    'https://topmuz.ru/wa-data/public/shop/products/44/50/45044/images/57487/57487.970.jpg',
    ARRAY['jack'],
    ARRAY['XLR', 'jack']
  );
  PERFORM link_equipment_tags(v_id, ARRAY['di_box']);

  v_id := create_equipment(
    ARRAY['D.I.Box stereo'],
    'DI Boxes',
    NULL,
    'https://topmuz.ru/wa-data/public/shop/products/44/50/45044/images/57487/57487.970.jpg',
    ARRAY['jack'],
    ARRAY['XLR', 'jack']
  );
  PERFORM link_equipment_tags(v_id, ARRAY['di_box']);

  v_id := create_equipment(
    ARRAY['XLR out'],
    'DI Boxes'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['xlr_out']);

  v_id := create_equipment(
    ARRAY['Shure SM57'],
    'Microphones',
    NULL,
    'https://cdn-icons-png.flaticon.com/128/464/464195.png'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['microphone', 'dynamic']);

  v_id := create_equipment(
    ARRAY['Shure SM58'],
    'Microphones',
    NULL,
    'https://cdn-icons-png.flaticon.com/128/464/464195.png'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['microphone', 'dynamic']);

  v_id := create_equipment(
    ARRAY['Shure Beta SM58'],
    'Microphones',
    NULL,
    'https://cdn-icons-png.flaticon.com/128/464/464195.png'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['microphone', 'dynamic']);

  v_id := create_equipment(
    ARRAY['Shure SM81'],
    'microphone',
    NULL,
    'https://cdn-icons-png.flaticon.com/128/464/464195.png'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['microphone', 'condensator']);

  v_id := create_equipment(
    ARRAY['Shure Beta 91A'],
    'microphone',
    NULL,
    'https://cdn-icons-png.flaticon.com/128/464/464195.png'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['microphone', 'condensator']);

  v_id := create_equipment(
    ARRAY['Shure B52'],
    NULL,
    'https://cdn-icons-png.flaticon.com/512/7663/7663253.png'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['microphone', 'condensator']);

  v_id := create_equipment(
    ARRAY['Sennheiser E904'],
    NULL,
    'https://cdn-icons-png.flaticon.com/512/2168/2168497.png'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['microphone', 'dynamic']);

  v_id := create_equipment(
    ARRAY['Sennheiser E604'],
    NULL,
    'https://cdn-icons-png.flaticon.com/512/2168/2168497.png'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['microphone', 'dynamic']);

  v_id := create_equipment(
    ARRAY['AKG D112'],
    NULL,
    'https://cdn-icons-png.flaticon.com/512/2168/2168497.png'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['microphone', 'dynamic']);

  v_id := create_equipment(
    ARRAY['AKG C451'],
    NULL,
    'https://cdn-icons-png.flaticon.com/512/2168/2168497.png'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['microphone', 'dynamic']);

  -- Stands
  v_id := create_equipment(
    ARRAY['small stand', 'стойка маленькая'],
    'Stands',
    NULL,
    'https://cdn-icons-png.flaticon.com/512/5225/5225278.png'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['stand']);

  v_id := create_equipment(
    ARRAY['high stand', 'стойка высокая'],
    'stand',
    NULL,
    'https://cdn-icons-png.flaticon.com/512/5225/5225278.png'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['stand']);

  -- Connect
  v_id := create_equipment(
    ARRAY['cable XLR-XLR', 'XLR-XLR шнур'],
    'cable',
    '6 метров'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['xlr_xlr', 'cable']);

  v_id := create_equipment(
    ARRAY['cable XLR-XLR', 'XLR-XLR шнур'],
    'cable',
    '3 метрa'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['xlr_xlr', 'cable']);

  v_id := create_equipment(
    ARRAY['cable Jack-Jack', 'Jack-Jack шнур'],
    'cable',
    '6 метров'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['jack_jack', 'cable']);

  v_id := create_equipment(
    ARRAY['cable Jack-Jack', 'Jack-Jack шнур'],
    'cable',
    '3 метрa'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['jack_jack', 'cable']);

  v_id := create_equipment(
    ARRAY['Radio', 'Беспроводной'],
    'radio'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['radio']);

  -- Extra
  v_id := create_equipment(
    ARRAY['guitar stand', 'гитарная стойка'],
    'gtr_stand',
    'Quik Lock',
    'https://static.thenounproject.com/png/645101-200.png'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['extra', 'gtr_stand']);

  v_id := create_equipment(
    ARRAY['key stand', 'клавишная стойка'],
    'key_stand',
    'Quik Lock',
    'https://cdn-icons-png.flaticon.com/128/4882/4882707.png'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['extra', 'key_stand']);

  v_id := create_equipment(
    ARRAY['Hi-hat stand', 'Стойка под хэт двуногая, или вращающаяся трехногая'],
    NULL,
    'https://cdn-icons-png.flaticon.com/512/15984/15984506.png'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['drumkit', 'extra']);

  v_id := create_equipment(
    ARRAY['Cymbal stands', 'Стойки для тарелок'],
    NULL,
    'https://cdn-icons-png.flaticon.com/512/425/425326.png'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['drumkit']);

  v_id := create_equipment(
    ARRAY['Snare stand', 'Стойка для малого барабана'],
    'увесистая топовой модели',
    'https://cdn-icons-png.flaticon.com/512/7567/7567529.png'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['drumkit', 'extra']);

  v_id := create_equipment(
    ARRAY['drum stool', 'стул для барабанщика'],
    NULL,
    'https://cdn-icons-png.flaticon.com/512/14960/14960172.png'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['extra', 'drumkit']);

  v_id := create_equipment(
    ARRAY['drum sticks 5B size', 'барабанные палочки размер 5B'],
    NULL,
    'https://cdn-icons-png.flaticon.com/512/7831/7831892.png'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['extra', 'drumkit']);

  v_id := create_equipment(
    ARRAY['carpet', 'коврик, если сцена гладкая'],
    NULL,
    'https://cdn-icons-png.flaticon.com/512/1750/1750883.png'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['extra', 'drumkit']);

  v_id := create_equipment(
    ARRAY['drum shield', 'звукоизоляционный щит']
  );
  PERFORM link_equipment_tags(v_id, ARRAY['extra', 'drumkit']);

  v_id := create_equipment(
    ARRAY['рiano stool', 'банкетка для рояля'],
    NULL,
    'https://cdn-icons-png.flaticon.com/512/1888/1888915.png'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['extra', 'piano']);

  v_id := create_equipment(
    ARRAY['Tablet with software for remote control of the mixer', 'Планшет с софтом от пульта'],
    NULL,
    'https://cdn-icons-png.flaticon.com/128/1530/1530273.png'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['mixer', 'extra']);

  v_id := create_equipment(
    ARRAY['Music stand', 'Пюпитр'],
    NULL,
    'https://cdn-icons-png.flaticon.com/512/2778/2778539.png'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['extra', 'music_stand']);

  -- Monitors
  v_id := create_equipment(
    ARRAY['Floor monitor', 'Напольный монитор'],
    'extra',
    NULL,
    'icons.monitor'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['extra']);

  v_id := create_equipment(
    ARRAY['In-ear monitor', 'Ушной монитор'],
    'extra',
    NULL,
    'icons.monitor'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['extra']);

  v_id := create_equipment(
    ARRAY['XLR'],
    'xlr_out',
    'Микшерный пульт',
    'icons.monitor'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['xlr_out']);

  v_id := create_equipment(
    ARRAY['Jack'],
    'jack_jack',
    'Микшерный пульт',
    'icons.monitor'
  );
  PERFORM link_equipment_tags(v_id, ARRAY['jack_jack']);

END $$;
-- Script for inserting equipment data
DO $$ 
DECLARE
  v_id uuid;
BEGIN
  -- Drums equipment
  v_id := create_equipment(
    ARRAY['Tama Superstar Classic', 'Тама Суперстар Классик'],
    'Drums',
    'Maple shells, vintage look, exceptional sound',
    'icons.drums',
    ARRAY[]::TEXT[], -- no inputs
    ARRAY[]::TEXT[]  -- no outputs
  );
  PERFORM link_equipment_tags(v_id, ARRAY['drumkit', 'backline']);

  -- Amplifiers
  v_id := create_equipment(
    ARRAY['Ampeg SVT-4PRO', 'Ампег СВТ-4ПРО'],
    'Amplifiers',
    'Professional bass amplifier head, 1200W',
    'icons.bass_amp',
    ARRAY['jack'],
    ARRAY['speakon', 'XLR']
  );
  PERFORM link_equipment_tags(v_id, ARRAY['bass_amp', 'backline']);

  v_id := create_equipment(
    ARRAY['Marshall JCM800', 'Маршал ДжейСиЭм800'],
    'Amplifiers',
    'Classic guitar amplifier head, 100W',
    'icons.guitar_amp',
    ARRAY['jack'],
    ARRAY['speakon', 'XLR']
  );
  PERFORM link_equipment_tags(v_id, ARRAY['gtr_amp', 'backline']);

  -- Piano
  v_id := create_equipment(
    ARRAY['Yamaha C7X', 'Ямаха С7Х'],
    'Piano',
    'Concert grand piano, 7\'6" length',
    'icons.piano',
    ARRAY[]::TEXT[],
    ARRAY[]::TEXT[]
  );
  PERFORM link_equipment_tags(v_id, ARRAY['piano', 'backline']);

  -- Microphones
  v_id := create_equipment(
    ARRAY['Neumann U87', 'Нойман У87'],
    'Microphones',
    'Large-diaphragm condenser microphone',
    'icons.microphone',
    ARRAY[]::TEXT[],
    ARRAY['XLR']
  );
  PERFORM link_equipment_tags(v_id, ARRAY['microphone', 'condensator']);

  v_id := create_equipment(
    ARRAY['Shure Beta 52A', 'Шур Бета 52А'],
    'Microphones',
    'Dynamic kick drum microphone',
    'icons.microphone',
    ARRAY[]::TEXT[],
    ARRAY['XLR']
  );
  PERFORM link_equipment_tags(v_id, ARRAY['microphone', 'dynamic']);

  -- DI Boxes
  v_id := create_equipment(
    ARRAY['Radial JDI', 'Радиал ДжейДиАй'],
    'DI Boxes',
    'Passive direct box for instruments',
    'icons.di_box',
    ARRAY['jack'],
    ARRAY['XLR', 'jack']
  );
  PERFORM link_equipment_tags(v_id, ARRAY['di_box']);

  -- Stands
  v_id := create_equipment(
    ARRAY['K&M 210/9', 'К&М 210/9'],
    'Stands',
    'Professional microphone stand with boom arm',
    'icons.mic_stand',
    ARRAY[]::TEXT[],
    ARRAY[]::TEXT[]
  );
  PERFORM link_equipment_tags(v_id, ARRAY['stand']);

  -- Cables
  v_id := create_equipment(
    ARRAY['Mogami Gold Studio', 'Могами Голд Студио'],
    'Cables',
    'Professional XLR cable, 20ft/6m',
    'icons.cable',
    ARRAY[]::TEXT[],
    ARRAY[]::TEXT[]
  );
  PERFORM link_equipment_tags(v_id, ARRAY['cable', 'xlr_xlr']);

  -- Mixer
  v_id := create_equipment(
    ARRAY['Allen & Heath dLive S7000', 'Ален энд Хит ДиЛайв С7000'],
    'Mixer',
    'Professional digital mixing system',
    'icons.mixer',
    ARRAY['XLR', 'jack', 'AES/EBU'],
    ARRAY['XLR', 'AES/EBU']
  );
  PERFORM link_equipment_tags(v_id, ARRAY['mixer', 'foh']);

  -- Accessories
  v_id := create_equipment(
    ARRAY['Ultimate Support APEX AX-90', 'Ультимейт Саппорт АПЕКС АХ-90'],
    'Accessories',
    'Professional column keyboard stand',
    'icons.keyboard_stand',
    ARRAY[]::TEXT[],
    ARRAY[]::TEXT[]
  );
  PERFORM link_equipment_tags(v_id, ARRAY['key_stand', 'extra']);

END $$;
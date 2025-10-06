export const slugs = {
  musicianIds: 'musicianIds',
  instrument: 'instrument',
  equipment: 'equipment',
  microphones: 'microphones', // incorrect naming
  stands: 'stands',
  connect: 'connect',
  extensions: 'extensions',
  monitorIds: 'monitorIds',
  monitors: 'monitors',
} as const;

export const tags = {
  instrument: 'instrument',
  drumkit: 'drumkit',
  extra: 'extra',
  vox: 'vox',
  mixer: 'mixer',
  foh: 'foh',
  backline: 'backline',
  microphone: 'microphone',
  dynamic: 'dynamic',
  condensator: 'condensator',
  di_box: 'd.i.box',
  xlr_out: 'XLR_out',
  xlr_xlr: 'XLR_XLR',
  jack_jack: 'jack_jack',
  radio: 'radio',
  cable: 'cable',
  bass_amp: 'bass_amp',
  gtr_amp: 'gtr_amp',
  stand: 'stand',
  gtr_stand: 'gtr_stand',
  key_stand: 'key_stand',
  drum_stand: 'drum_stand',
  music_stand: 'music_stand',
  piano: 'piano',

  no_items: 'no_items', // deprecate adding equipment
} as const;

export const icons = {
  drums: 'https://cdn-icons-png.flaticon.com/512/4504/4504833.png',
  bass: 'https://cdn-icons-png.flaticon.com/512/5624/5624980.png',
  vox: 'https://cdn-icons-png.flaticon.com/512/3788/3788397.png',
  keys: 'https://cdn-icons-png.flaticon.com/512/5164/5164630.png',
  mixer: 'https://cdn-icons-png.flaticon.com/512/3775/3775023.png',
  monitor: 'https://cdn-icons-png.flaticon.com/512/7289/7289728.png',
  emptyAvatar: 'https://cdn-icons-png.flaticon.com/512/847/847969.png',
  emptyPhoto: 'https://cdn-icons-png.flaticon.com/512/18881/18881760.png',
}

export const getRandomArbitrary = (min: number, max: number): number => {
  return Math.random() * (max - min) + min;
}

export const generateID = () => getRandomArbitrary(0, 100).toString();


export interface EquipmentItem {
  id:           string,
  slugs:        string[], // rename to categories
  tags?: 		    string[],
  name: 		    string[],
  descr?:   	  string,
  connect?: 	  string,
  picture?: 	  string,
}

export const mainBD: EquipmentItem[] = [
  // Equipments
  {
    id: 'dr-drums',
    slugs: [slugs.equipment],
    tags: [tags.drumkit],
    name: ['Drums', 'Ударная установка'],
    descr: 'DW, Pearl. Не Ludwig, не Gretsch',
    picture: icons.drums,
  },
  {
    id: 'dr-Kick',
    slugs: [slugs.equipment],
    tags: [tags.drumkit],
    name: ['Kick', 'Бочка'],
    descr: '22”/20”',
  },
  {
    id: 'dr-RTom1',
    slugs: [slugs.equipment],
    tags: [tags.drumkit],
    name: ['Rack tom 1', '1 навесной том'],
    descr: '10”/12”',
  },
  {
    id: 'dr-RTom2',
    slugs: [slugs.equipment],
    tags: [tags.drumkit],
    name: ['Rack tom 2', '2 навесной том'],
    descr: '12”',
  },
  {
    id: 'dr-FlTom',
    slugs: [slugs.equipment],
    tags: [tags.drumkit],
    name: ['Floor tom', 'Напольный том'],
    descr: '14”/16”',
  },
  {
    id: generateID(),
    slugs: [slugs.equipment],
    tags: [tags.backline, tags.bass_amp],
    name: ['Bass amp', 'Басовый комбик'],
    descr: 'Gallien-Krueger, Ampeq, Hartke',
    picture: 'https://sheremetrecords.com/musicrider-ionic/img/iid98a5a2ad5885ea4916aedd57f44923a8-4828420-images-thumbsn13',
  },
  {
    id: generateID(),
    slugs: [slugs.equipment],
    tags: [tags.backline, tags.bass_amp],
    name: ['Walkabout 1x12 Bass Combo'],
    descr: 'Mesa Boogie',
    picture: 'https://sheremetrecords.com/musicrider-ionic/img/iide1c5aac2b5f83dba8492f2ec5cc1e28b-5232029-images-thumbsn13',
  },
  {
    id: 'sel-bass-combo',
    slugs: [slugs.equipment],
    tags: [tags.backline, tags.bass_amp],
    name: ['Mark V 112 Custom 3'],
    descr: 'Mesa Boogie',
    picture: 'https://sheremetrecords.com/musicrider-ionic/img/iid315097506c5dbc726bf524159954dd69-5865609-images-thumbsn13',
  },
  {
    id: generateID(),
    slugs: [slugs.equipment],
    tags: [tags.backline, tags.bass_amp],
    name: ['P410D Powerhouse'],
    descr: 'Mesa Boogie',
    picture: 'https://sheremetrecords.com/musicrider-ionic/img/iid91c3c9d8c574604ceecf62467dd2013d-4442360-images-thumbsn13',
  },
  {
    id: generateID(),
    slugs: [slugs.equipment],
    tags: [tags.backline, tags.bass_amp],
    name: ['Express Plus 5:25'],
    descr: 'Mesa Boogie',
    picture: 'https://sheremetrecords.com/musicrider-ionic/img/iid98a5a2ad5885ea4916aedd57f44923a8-4828420-images-thumbsn13'
  },
  {
    id: generateID(),
    slugs: [slugs.equipment],
    tags: [tags.backline, tags.bass_amp],
    name: ['RB-112'],
    descr: 'Ampeg',
    picture: 'https://sheremetrecords.com/musicrider-ionic/img/iid3c058b89b5ae16452a4469f9bfc77849-5235093-images-thumbsn13'
  },
  {
    id: 'sel-gtr-amp',
    slugs: [slugs.equipment],
    tags: [tags.backline, tags.gtr_amp],
    name: ['Twin Reverb'],
    descr: 'Fender',
    // picture: './img/stageplan/gtr.png',
    picture: 'https://cdn-icons-png.flaticon.com/512/5759/5759917.png',
  },
  {
    id: generateID(),
    slugs: [slugs.equipment],
    tags: [tags.backline, tags.gtr_amp],
    name: ['Guitar amp', 'Гитарный комбик'],
    descr: 'ENGL',
    // picture: './img/stageplan/gtr-engl.png',
    picture: 'https://cdn-icons-png.flaticon.com/512/10088/10088112.png',
  },
  {
    id: 'piano',
    slugs: [slugs.equipment],
    tags: [tags.backline, tags.piano],
    name: ['Piano', 'Рояль'],
    descr: 'Steinway',
    picture: 'https://cdn-icons-png.flaticon.com/512/106/106069.png',
  },
  {
    id: 'mixer-console',
    slugs: [slugs.equipment],
    tags: [tags.mixer, tags.foh],
    name: ['Digital mixing console','Цифровой пульт'],
    descr: 'Beringer, Yamaha, Allen&Heath iLive',
    picture: 'https://m.media-amazon.com/images/I/81Ep6CKhvOL.jpg',
  },

  // MICROPHONES

  {
    id: 'sel-DI-box',
    slugs: [slugs.microphones],
    tags: [tags.di_box],
    name: ['D.I.Box mono'],
    picture: 'https://topmuz.ru/wa-data/public/shop/products/44/50/45044/images/57487/57487.970.jpg',
  },
  {
    id: generateID(),
    slugs: [slugs.microphones],
    tags: [tags.di_box],
    name: ['D.I.Box stereo'],
    picture: 'https://topmuz.ru/wa-data/public/shop/products/44/50/45044/images/57487/57487.970.jpg',
  },
  {
    id: 'sel-xlr-out',
    slugs: [slugs.microphones],
    tags: [tags.xlr_out],
    name: ['XLR out'],
  },

  {
    id: 'sm57',
    slugs: [slugs.microphones],
    tags: [tags.microphone, tags.dynamic],
    name: ['Shure SM57'],
    picture: 'https://cdn-icons-png.flaticon.com/128/464/464195.png',
  },
  {
    id: 'sm58',
    slugs: [slugs.microphones],
    tags: [tags.microphone, tags.dynamic],
    name: ['Shure SM58'],
    picture: 'https://cdn-icons-png.flaticon.com/128/464/464195.png',
  },
  {
    id: 'sm58b',
    slugs: [slugs.microphones],
    tags: [tags.microphone, tags.dynamic],
    name: ['Shure Beta SM58'],
    picture: 'https://cdn-icons-png.flaticon.com/128/464/464195.png',
  },
  {
    id: 'sm81',
    slugs: [slugs.microphones],
    tags: [tags.microphone, tags.condensator],
    name: ['Shure SM81'],
    picture: 'https://cdn-icons-png.flaticon.com/128/464/464195.png',
  },
  {
    id: 'beta91A',
    slugs: [slugs.microphones],
    tags: [tags.microphone, tags.condensator],
    name: ['Shure Beta 91A'],
    picture: 'https://cdn-icons-png.flaticon.com/128/464/464195.png',
  },
  {
    id: 'B52',
    slugs: [slugs.microphones],
    tags: [tags.microphone, tags.condensator],
    name: ['Shure B52'],
    picture: 'https://cdn-icons-png.flaticon.com/512/7663/7663253.png',
  },

  {
    id: 'Sennheiser E904',
    slugs: [slugs.microphones],
    tags: [tags.microphone, tags.dynamic],
    name: ['Sennheiser E904'],
    picture: 'https://cdn-icons-png.flaticon.com/512/2168/2168497.png',
  },
  {
    id: 'Sennheiser E604',
    slugs: [slugs.microphones],
    tags: [tags.microphone, tags.dynamic],
    name: ['Sennheiser E604'],
    picture: 'https://cdn-icons-png.flaticon.com/512/2168/2168497.png',
  },
  {
    id: 'AKG D112',
    slugs: [slugs.microphones],
    tags: [tags.microphone, tags.dynamic],
    name: ['AKG D112'],
    picture: 'https://cdn-icons-png.flaticon.com/512/2168/2168497.png',
  },
  {
    id: 'AKG C451',
    slugs: [slugs.microphones],
    tags: [tags.microphone, tags.dynamic],
    name: ['AKG C451'],
    picture: 'https://cdn-icons-png.flaticon.com/512/2168/2168497.png',
  },

  // STANDS

  {
    id: 'small stand',
    slugs: [slugs.stands],
    tags: [tags.stand],
    name: ['small stand', 'стойка маленькая'],
    picture: 'https://cdn-icons-png.flaticon.com/512/5225/5225278.png',
  },
  {
    id: 'high stand',
    slugs: [slugs.stands],
    tags: [tags.stand],
    name: ['high stand', 'стойка высокая'],
    picture: 'https://cdn-icons-png.flaticon.com/512/5225/5225278.png',
  },

  // CONNECT

  {
    id: 'XLR-XLR-6',
    slugs: [slugs.connect],
    tags: [tags.xlr_xlr, tags.cable],
    name: ['cable XLR-XLR', 'XLR-XLR шнур'],
    descr: '6 метров',
  },
  {
    id: 'XLR-XLR-3',
    slugs: [slugs.connect],
    tags: [tags.xlr_xlr, tags.cable],
    name: ['cable XLR-XLR', 'XLR-XLR шнур'],
    descr: '3 метрa',
  },
  {
    id: 'jack-jack-6',
    slugs: [slugs.connect],
    tags: [tags.jack_jack, tags.cable],
    name: ['cable Jack-Jack', 'Jack-Jack шнур'],
    descr: '6 метров',
  },
  {
    id: 'jack-jack-3',
    slugs: [slugs.connect],
    tags: [tags.jack_jack, tags.cable],
    name: ['cable Jack-Jack', 'Jack-Jack шнур'],
    descr: '3 метрa',
  },
  {
    id: 'radio',
    slugs: [slugs.connect],
    tags: [tags.radio],
    name: ['Radio', 'Беспроводной'],
  },


  // EXTRA

  {
    id: 'sel-gtr-stand',
    slugs: [slugs.extensions],
    tags: [tags.extra, tags.gtr_stand],
    name: ['guitar stand', 'гитарная стойка'],
    descr: 'Quik Lock',
    picture: 'https://static.thenounproject.com/png/645101-200.png',
  },
  {
    id: 'sel-key-stand',
    slugs: [slugs.extensions],
    tags: [tags.extra, tags.key_stand],
    name: ['key stand', 'клавишная стойка'],
    descr: 'Quik Lock',
    picture: 'https://cdn-icons-png.flaticon.com/128/4882/4882707.png',
  },
  {
    id: 'dr-hat-stand',
    slugs: [slugs.extensions],
    tags: [tags.drumkit, tags.extra],
    name: ['Hi-hat stand', 'Стойка под хэт двуногая, или вращающаяся трехногая'],
    picture: 'https://cdn-icons-png.flaticon.com/512/15984/15984506.png',
  },
  {
    id: 'dr-CymStands',
    slugs: [slugs.extensions],
    tags: [tags.drumkit, tags.drumkit],
    name: ['Cymbal stands', 'Стойки для тарелок'],
    picture: 'https://cdn-icons-png.flaticon.com/512/425/425326.png',
  },
  {
    id: 'dr-SnStand',
    slugs: [slugs.extensions],
    tags: [tags.drumkit, tags.extra],
    name: ['Snare stand', 'Стойка для малого барабана'],
    descr: 'увесистая топовой модели',
    picture: 'https://cdn-icons-png.flaticon.com/512/7567/7567529.png',
  },
  {
    id: 'dr-drumStool',
    slugs: [slugs.extensions],
    tags: [tags.extra, tags.drumkit],
    name: ['drum stool', 'стул для барабанщика'],
    picture: 'https://cdn-icons-png.flaticon.com/512/14960/14960172.png',
  },
  {
    id: 'dr-drumSticks',
    slugs: [slugs.extensions],
    tags: [tags.extra, tags.drumkit],
    name: ['drum sticks 5B size', 'барабанные палочки размер 5B'],
    picture: 'https://cdn-icons-png.flaticon.com/512/7831/7831892.png',
  },
  {
    id: 'dr-carpet',
    slugs: [slugs.extensions],
    tags: [tags.extra, tags.drumkit],
    name: ['carpet', 'коврик, если сцена гладкая'],
    picture: 'https://cdn-icons-png.flaticon.com/512/1750/1750883.png',
  },
  {
    id: 'dr-drumShield',
    slugs: [slugs.extensions],
    tags: [tags.extra, tags.drumkit],
    name: ['drum shield', 'звукоизоляционный щит'],
  },
  {
    id: 'piano-stool',
    slugs: [slugs.extensions],
    tags: [tags.extra, tags.piano],
    name: ['рiano stool', 'банкетка для рояля'],
    picture: 'https://cdn-icons-png.flaticon.com/512/1888/1888915.png',
  },
  {
    id: 'mixer-tablet',
    slugs: [slugs.extensions],
    tags: [tags.mixer, tags.extra],
    name: ['Tablet with software for remote control of the mixer','Планшет с софтом от пульта'],
    picture: 'https://cdn-icons-png.flaticon.com/128/1530/1530273.png',
  },
  {
    id: generateID(),
    slugs: [slugs.extensions],
    tags: [tags.extra, tags.music_stand],
    name: ['Music stand', 'Пюпитр'],
    descr: '',
    picture: 'https://cdn-icons-png.flaticon.com/512/2778/2778539.png',
  },

  // MONITORS

  {
    id: 'mon-floor',
    slugs: [slugs.monitors],
    name: ['Floor monitor', 'Напольный монитор'],
    descr: '',
    picture: icons.monitor,
  },
  {
    id: 'mon-inEar',
    slugs: [slugs.monitors],
    name: ['In-ear monitor', 'Ушной монитор'],
    descr: '',
    picture: icons.monitor,
  },
  {
    id: 'mon-XLR',
    slugs: [slugs.monitors],
    name: ['XLR'],
    descr: 'Микшерный пульт',
    picture: icons.monitor,
  },
  {
    id: 'mon-JACK',
    slugs: [slugs.monitors],
    name: ['Jack'],
    descr: 'Микшерный пульт',
    picture: icons.monitor,
  },
];
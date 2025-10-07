import { LocalizedString } from './localization';
import { ConnectionInputs, ConnectionOutputs } from './connections';

export enum EquipmentMarker {
  INSTRUMENT = 'instrument',
  DEVICE = 'device',
  MONITOR = 'monitor',
  SIGNAL = 'signal',
  EXTRA = 'extra',
  STAND = 'stand',
  CONNECTOR = 'connector'
}

export interface Tag {
  id: string;
  name: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface Equipment {
  id: string;
  name: LocalizedString;
  descr?: string | null;
  icon?: string | null;
  picture?: string | null;
  category_id: string;
  inputs: ConnectionInputs;
  outputs: ConnectionOutputs;
  marker: EquipmentMarker;
  
  created_at?: string;
  updated_at?: string;
// for Forms
  category?: Category;
  tags?: Tag[];
}

export interface EquipmentTag {
  equipment_id: string;
  tag_id: string;
}

export interface EquipmentTagJoin {
  tag_id: string;
  tags: {
    id: string;
    name: string;
  }[];
}

export interface EquipmentFormData extends Omit<Equipment, 'id' | 'created_at' | 'updated_at'> {
  picture: string;
  tags: Tag[];
}

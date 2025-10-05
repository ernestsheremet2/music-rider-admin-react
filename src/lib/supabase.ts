import { createClient } from '@supabase/supabase-js';
import { Locale } from './locales';
import { ConnectionType } from './types/ConnectionType';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Tag = {
  id: string;
  name: string;
};

export type Category = {
  id: string;
  name: string;
};

export type Article = {
  id: string;
  title: string;
  content: string;
  category_id: string | null;
  published: boolean;
  created_at: string;
  updated_at: string;
};

export type Equipment = {
  id: string;
  name: Record<Locale, string>;
  descr: string | null;
  icon: string | null;
  inputs: Record<ConnectionType, number>;
  outputs: Record<ConnectionType, number>;
  picture: string | null;
  category_id: string;
  category?: Category;
  created_at: string;
  updated_at: string;
  tags?: Tag[];
};

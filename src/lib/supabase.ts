import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Tag = {
  id: string;
  name: string;
  created_at: string;
  updated_at: string;
};

export type Equipment = {
  id: string;
  name: string;
  descr: string | null;
  icon: string | null;
  inputs: number;
  outputs: number;
  created_at: string;
  updated_at: string;
  tags?: Tag[];
};

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface ProjectInquiry {
  name: string;
  business_name: string;
  business_type: string;
  social_link?: string;
  services_needed: string[];
  budget_range: string;
  timeline: string;
  contact: string;
  project_details?: string;
}

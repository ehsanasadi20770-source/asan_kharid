import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://nmdvmpprnttjscottrpjn.supabase.co";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "sb_publishable_6elmAI2WLKXcuQOkzwBn1g_Rv2aY68n";

export const supabase = createClient(supabaseUrl, supabaseKey);

export type Category = {
  id: string;
  name: string;
  name_en: string | null;
  icon: string | null;
  slug: string | null;
  sort_order: number;
  is_active: boolean;
};

export type Store = {
  id: string;
  name: string;
  description: string | null;
  logo_url: string | null;
  website_url: string;
  category_id: string | null;
  is_iranian: boolean;
  is_active: boolean;
  is_featured: boolean;
  click_count: number;
  sort_order: number;
  categories?: Category | null;
};

export type SiteSetting = {
  id: string;
  key: string;
  value: string | null;
};

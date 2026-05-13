import { createClient } from '@supabase/supabase-js';

export type DbUser = {
  id: string;
  email: string;
  name: string;
  password_hash: string;
  membership_tier: 'bronze' | 'silver' | 'gold';
  points: number;
  created_at: string;
};

export function getSupabaseAdmin() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  );
}

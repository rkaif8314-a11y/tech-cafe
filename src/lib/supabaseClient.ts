import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

// Supabase is an optional production data layer. The UI must still boot when
// deployment environment variables have not been configured yet; otherwise a
// missing environment variable turns into a blank page before React renders.
const FALLBACK_URL = 'https://placeholder.supabase.co';
const FALLBACK_KEY = 'public-anon-key-not-configured';
const configured = Boolean(url && key && key !== 'YOUR_SUPABASE_PUBLISHABLE_KEY');

const fallbackClient = {
  auth: {
    async getSession() {
      const role = typeof window !== 'undefined' ? window.localStorage.getItem('techcafe-role') : null;
      return { data: { session: role ? { user: { id: 'local-demo-user' } } : null }, error: null };
    },
    onAuthStateChange() {
      return { data: { subscription: { unsubscribe() {} } } };
    },
  },
  from() {
    return {
      select() {
        return {
          eq() {
            return {
              async maybeSingle() {
                const role = typeof window !== 'undefined' ? window.localStorage.getItem('techcafe-role') : null;
                return { data: role ? { role } : null, error: null };
              },
            };
          },
        };
      },
    };
  },
} as unknown as SupabaseClient;

export const supabase: SupabaseClient = configured
  ? createClient(url!, key!, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
      },
    })
  : fallbackClient;

export const isSupabaseConfigured = configured;
export const supabaseUrl = url || FALLBACK_URL;
export const supabaseKey = key || FALLBACK_KEY;

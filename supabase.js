import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from './config.js';

if (SUPABASE_URL.includes('YOUR_PROJECT_REF') || SUPABASE_PUBLISHABLE_KEY.startsWith('YOUR_')) {
  console.warn('Supabase is not configured yet. Edit portal/config.js using your project URL and publishable/anon key.');
}
export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});
export async function requireUser() {
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) { location.href = '/portal/login.html'; return null; }
  return user;
}
export function roleOf(user) { return user?.app_metadata?.role || 'member'; }

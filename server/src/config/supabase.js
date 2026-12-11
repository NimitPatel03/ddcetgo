import { createClient } from "@supabase/supabase-js";
import { env } from "./env.js";

/**
 * Stateless Supabase client configured from environment variables.
 * Uses insert-only access under RLS on contact_messages.
 */
export const supabase = createClient(env.supabaseUrl, env.supabaseKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
});

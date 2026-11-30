import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/** Public project settings. The anon key is the only credential this client accepts. */
export type SupabasePublicConfig = {
  url: string;
  anonKey: string;
};

/**
 * Supabase client for the browser and the mobile app.
 * Service-role keys and third-party credentials stay on the server.
 */
export function createSupabaseClient(
  config: SupabasePublicConfig,
): SupabaseClient {
  return createClient(config.url, config.anonKey);
}

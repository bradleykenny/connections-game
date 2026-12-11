import { createClient } from "@supabase/supabase-js";

// Service-role client: bypasses row-level security.
// Only import this from server code (server actions, route handlers).
// SUPABASE_SERVICE_ROLE_KEY deliberately has no NEXT_PUBLIC_ prefix so
// Next.js never inlines it into a browser bundle.
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY",
    );
  }

  return createClient(url, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { createClient as createSupabaseAdminClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';
import { isSupabaseConfigured } from './client';
import { AdminUser } from '@/types';

export const createServerSupabaseClient = () => {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const cookieStore = cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
        set(name: string, value: string, options: CookieOptions) {
          try {
            cookieStore.set({ name, value, ...options });
          } catch {
            // Ignored inside read-only Server Components
          }
        },
        remove(name: string, options: CookieOptions) {
          try {
            cookieStore.set({ name, value: '', ...options });
          } catch {
            // Ignored inside read-only Server Components
          }
        },
      },
    }
  );
};

/**
 * Server-only Supabase client using the service_role key.
 * NEVER import or call this from any client component.
 */
export const createAdminServiceClient = () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey || serviceRoleKey.includes('placeholder')) {
    return null;
  }

  return createSupabaseAdminClient(url, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
};

/**
 * Verifies both an authenticated Supabase session AND active membership
 * in public.admin_users. Returns the AdminUser record or null.
 */
export async function verifyAdminSession(): Promise<{
  isAdmin: boolean;
  adminUser: AdminUser | null;
  error?: string;
}> {
  const supabase = createServerSupabaseClient();
  if (!supabase) {
    return { isAdmin: false, adminUser: null, error: 'Database service unavailable.' };
  }

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { isAdmin: false, adminUser: null, error: 'Authentication required.' };
  }

  const serviceClient = createAdminServiceClient();
  if (!serviceClient) {
    return { isAdmin: false, adminUser: null, error: 'Admin verification service unavailable.' };
  }

  const { data: adminRecord, error: roleError } = await serviceClient
    .from('admin_users')
    .select('*')
    .eq('user_id', user.id)
    .in('role', ['admin', 'editor'])
    .single();

  if (roleError || !adminRecord) {
    return { isAdmin: false, adminUser: null, error: 'Authorised administrator role required.' };
  }

  return { isAdmin: true, adminUser: adminRecord as AdminUser };
}

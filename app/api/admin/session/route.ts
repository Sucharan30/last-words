import { NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const { isAdmin, adminUser, error } = await verifyAdminSession();
  if (!isAdmin || !adminUser) {
    return NextResponse.json({ authenticated: false, error }, { status: 401 });
  }
  return NextResponse.json({
    authenticated: true,
    admin: {
      display_name: adminUser.display_name,
      role: adminUser.role,
    },
  });
}

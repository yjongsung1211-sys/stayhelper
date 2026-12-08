import { NextResponse } from 'next/server';
import { loadHarnessPublicSnapshot } from '@/lib/harness-snapshot';

export const dynamic = 'force-dynamic';

export async function GET() {
  const snapshot = await loadHarnessPublicSnapshot();
  return NextResponse.json(snapshot, {
    headers: {
      'Cache-Control': 'no-store, max-age=0',
    },
  });
}

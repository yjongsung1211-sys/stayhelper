import HarnessDashboardClient from '@/components/harness/HarnessDashboardClient';
import { loadHarnessPublicSnapshot } from '@/lib/harness-snapshot';

export const dynamic = 'force-dynamic';

export default async function HarnessShowcasePage() {
  const initialSnapshot = await loadHarnessPublicSnapshot();
  return <HarnessDashboardClient initialSnapshot={initialSnapshot} />;
}

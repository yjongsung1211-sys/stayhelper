import fs from 'node:fs/promises';
import path from 'node:path';

export interface HarnessKpis {
  window_days: number;
  success_rate_pct: number;
  total_public_runs: number;
  policy_blocks_caught: number;
  auto_healed_count: number;
  monthly_ai_cost_usd: number;
}

export interface HarnessPipelineStatus {
  job_id: string;
  public_label: string;
  status: 'PASS' | 'WARN' | 'FAIL' | 'BLOCKED' | string;
  duration_ms: number;
  healed: boolean;
  finished_at: string;
  gate_summary: string;
  metrics: Record<string, string | number | boolean>;
}

export interface HarnessRecentEvent {
  job_id: string;
  public_label: string;
  status: 'PASS' | 'WARN' | 'FAIL' | 'BLOCKED' | string;
  healed: boolean;
  finished_at: string;
  summary: string;
}

export interface HarnessPublicSnapshot {
  project: string;
  generated_at: string;
  public_mode: boolean;
  kpis: HarnessKpis;
  pipelines: HarnessPipelineStatus[];
  recent_events: HarnessRecentEvent[];
}

function createEmptySnapshot(): HarnessPublicSnapshot {
  return {
    project: 'SoloHarness',
    generated_at: '',
    public_mode: true,
    kpis: {
      window_days: 7,
      success_rate_pct: 100.0,
      total_public_runs: 0,
      policy_blocks_caught: 0,
      auto_healed_count: 0,
      monthly_ai_cost_usd: 0.0,
    },
    pipelines: [],
    recent_events: [],
  };
}

/**
 * Loads ONLY the allowlist-sanitized public snapshot file.
 * Never reads harness_runs.jsonl or harness.local.json.
 */
export async function loadHarnessPublicSnapshot(): Promise<HarnessPublicSnapshot> {
  const snapshotPath = path.join(process.cwd(), 'data', 'harness_public_snapshot.json');
  try {
    const raw = await fs.readFile(snapshotPath, 'utf8');
    const parsed = JSON.parse(raw) as Partial<HarnessPublicSnapshot>;
    if (!parsed || parsed.public_mode !== true) {
      return createEmptySnapshot();
    }
    const fallback = createEmptySnapshot();
    return {
      project: typeof parsed.project === 'string' ? parsed.project : fallback.project,
      generated_at: typeof parsed.generated_at === 'string' ? parsed.generated_at : fallback.generated_at,
      public_mode: true,
      kpis: {
        window_days: Number(parsed.kpis?.window_days ?? fallback.kpis.window_days),
        success_rate_pct: Number(parsed.kpis?.success_rate_pct ?? fallback.kpis.success_rate_pct),
        total_public_runs: Number(parsed.kpis?.total_public_runs ?? fallback.kpis.total_public_runs),
        policy_blocks_caught: Number(parsed.kpis?.policy_blocks_caught ?? fallback.kpis.policy_blocks_caught),
        auto_healed_count: Number(parsed.kpis?.auto_healed_count ?? fallback.kpis.auto_healed_count),
        monthly_ai_cost_usd: Number(parsed.kpis?.monthly_ai_cost_usd ?? fallback.kpis.monthly_ai_cost_usd),
      },
      pipelines: Array.isArray(parsed.pipelines) ? parsed.pipelines : [],
      recent_events: Array.isArray(parsed.recent_events) ? parsed.recent_events : [],
    };
  } catch {
    return createEmptySnapshot();
  }
}

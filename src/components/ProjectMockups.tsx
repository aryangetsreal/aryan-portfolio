import { useState } from 'react';
import { Shield, Lock, CheckCircle2, AlertTriangle, Smartphone, Globe, Compass, FileText, Terminal } from 'lucide-react';

export function LimitroomMockup() {
  const [provider, setProvider] = useState<'codex' | 'claude' | 'antigravity'>('codex');

  const readings = {
    codex: {
      title: 'Codex CLI',
      window: '5h Window',
      remaining: '78%',
      reset: 'Resets in 2h 14m',
      source: 'Hook: ~/.codex/hooks.json (Stop)',
    },
    claude: {
      title: 'Claude Code',
      window: '5h + Weekly',
      remaining: '64%',
      reset: 'Resets in 3h 40m',
      source: 'Collector: --record-claude-usage',
    },
    antigravity: {
      title: 'Antigravity',
      window: 'Bucket Quota',
      remaining: '91%',
      reset: 'Sync via antigravity-quota.json',
      source: 'IDE / CLI Quota Snapshot',
    },
  } as const;

  const current = readings[provider];

  return (
    <div className="relative overflow-hidden border border-[#858D89]/25 bg-[#0A0D0C] p-4 sm:p-5">
      {/* Top mockup caption */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#858D89]/15 pb-2 font-mono text-[10px] tracking-[0.18em] text-[#858D89]">
        <span>ILLUSTRATIVE MOCKUP // MACOS FLOATING NSPanel (286 × 245 PT)</span>
        <span className="text-[#00C853]">LIQUID GLASS SURFACE</span>
      </div>

      {/* Simulated dark macOS menu bar */}
      <div className="mb-4 flex items-center justify-between rounded-t-sm border border-[#858D89]/20 bg-[#111513] px-3 py-1.5 font-mono text-[10px] text-[#929B96]">
        <div className="flex items-center gap-3">
          <span className="font-semibold text-[#E8EFEB]">Finder</span>
          <span className="hidden sm:inline">Terminal</span>
          <span className="hidden sm:inline">Xcode</span>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1 rounded-sm border border-[#00C853]/50 bg-[#00C853]/10 px-1.5 py-0.5 text-[#00C853]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00C853]" />
            {current.remaining}
          </span>
          <span>23:21</span>
        </div>
      </div>

      {/* Floating Gauge + Glass Panel */}
      <div className="relative flex flex-col items-center gap-4 py-2 sm:flex-row sm:items-start sm:justify-between">
        {/* Draggable Gauge Pill */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#00C853]/60 bg-[#151A17] shadow-[0_0_24px_rgba(0,200,83,0.18)]">
            <span className="font-mono text-xs font-semibold text-[#E8EFEB]">{current.remaining}</span>
          </div>
          <span className="font-mono text-[9px] tracking-[0.16em] text-[#858D89]">
            DRAGGABLE GAUGE
          </span>
        </div>

        {/* 286 x 245 inspired Glass Panel */}
        <div className="w-full max-w-[310px] rounded-xl border border-[#E8EFEB]/15 bg-[#121714]/90 p-3.5 shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-[#858D89]/20 pb-2">
            <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#E8EFEB]">
              LIMITROOM
            </span>
            <span className="font-mono text-[9px] text-[#00C853]">SAMPLE VALUES</span>
          </div>

          {/* Provider Switcher */}
          <div className="mt-2.5 grid grid-cols-3 gap-1 bg-[#080A09] p-1 font-mono text-[9px]">
            {(['codex', 'claude', 'antigravity'] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setProvider(key)}
                className={`py-1 uppercase transition-colors ${
                  provider === key
                    ? 'bg-[#00C853] font-semibold text-[#080A09]'
                    : 'text-[#929B96] hover:text-[#E8EFEB]'
                }`}
              >
                {key}
              </button>
            ))}
          </div>

          <div className="mt-3 space-y-2 border border-[#858D89]/15 bg-[#080A09]/80 p-3">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-semibold text-[#E8EFEB]">{current.title}</span>
              <span className="font-mono text-lg font-bold text-[#00C853]">{current.remaining}</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden bg-[#1A201D]">
              <div
                className="h-full bg-[#00C853] transition-all duration-300"
                style={{ width: current.remaining }}
              />
            </div>
            <div className="flex items-center justify-between font-mono text-[9px] text-[#929B96]">
              <span>{current.window}</span>
              <span>{current.reset}</span>
            </div>
          </div>

          <p className="mt-2.5 font-mono text-[9px] text-[#858D89]">{current.source}</p>
        </div>
      </div>
    </div>
  );
}

export function VeilMockup() {
  const [mode, setMode] = useState<'sanitized' | 'raw'>('sanitized');

  return (
    <div className="border border-[#858D89]/25 bg-[#0A0D0C] p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#858D89]/15 pb-2">
        <span className="font-mono text-[10px] tracking-[0.18em] text-[#858D89]">
          ILLUSTRATIVE PIPELINE // MULTILINGUAL RECORD FIREWALL
        </span>
        <div className="inline-flex border border-[#858D89]/30 bg-[#111513] font-mono text-[9px]">
          <button
            type="button"
            onClick={() => setMode('raw')}
            className={`px-2.5 py-1 transition-colors ${
              mode === 'raw' ? 'bg-[#858D89] font-semibold text-[#080A09]' : 'text-[#929B96]'
            }`}
          >
            RAW INPUT
          </button>
          <button
            type="button"
            onClick={() => setMode('sanitized')}
            className={`px-2.5 py-1 transition-colors ${
              mode === 'sanitized' ? 'bg-[#00C853] font-semibold text-[#080A09]' : 'text-[#929B96]'
            }`}
          >
            SANITIZED OUTPUT
          </button>
        </div>
      </div>

      {/* Record comparison box */}
      <div className="border border-[#858D89]/20 bg-[#080A09] p-3.5 font-mono text-xs leading-relaxed">
        {mode === 'raw' ? (
          <div className="space-y-1.5 text-[#E8EFEB]/90">
            <div className="text-[10px] text-[#858D89]">// OPD_NOTE_HINDI_EN.json (Illustrative)</div>
            <p>
              Patient: <span className="bg-[#858D89]/20 px-1 text-[#E8EFEB]">मोहम्मद इरफ़ान (Mohammad Irfan)</span> · Age:{' '}
              <span className="bg-[#858D89]/20 px-1">63</span> · Ph:{' '}
              <span className="bg-[#858D89]/20 px-1">+91-98XXXXXX12</span>
            </p>
            <p>
              Village: <span className="bg-[#858D89]/20 px-1">Rampur Kalan</span> · Admitted:{' '}
              <span className="bg-[#858D89]/20 px-1">2026-04-12 → 2026-04-16</span>
            </p>
            <p className="text-[#929B96]">
              Attending: Dr. S. Nair · Dx: Type 2 DM (E11) · Rx: Tab Metformin 500mg BD
            </p>
          </div>
        ) : (
          <div className="space-y-1.5 text-[#E8EFEB]/90">
            <div className="flex items-center justify-between text-[10px] text-[#00C853]">
              <span className="flex items-center gap-1">
                <Shield className="h-3 w-3" aria-hidden="true" />
                50-BIT HMAC-SHA256 PSEUDONYM + ARX BAND
              </span>
              <span>LOS: 4 DAYS PRESERVED</span>
            </div>
            <p>
              Patient: <span className="border border-[#00C853]/50 bg-[#00C853]/15 px-1 text-[#00C853]">PSN-7K9M2Q4X8P</span> · Age Band:{' '}
              <span className="border border-[#006B3C] bg-[#006B3C]/20 px-1 text-[#E8EFEB]">60–69</span> · Ph:{' '}
              <span className="text-[#858D89]">[PHONE_REDACTED]</span>
            </p>
            <p>
              Location: <span className="text-[#858D89]">[GEO_SUPPRESSED]</span> · Shifted:{' '}
              <span className="text-[#E8EFEB]">2026-06-03 → 2026-06-07</span>
            </p>
            <p className="text-[#00C853]/90">
              Attending: Dr. S. Nair (kept) · Dx: Type 2 DM (E11) · Rx: Tab Metformin 500mg BD
            </p>
          </div>
        )}
      </div>

      {/* 2-Pass indicators */}
      <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-[9px] tracking-[0.12em] text-[#929B96]">
        <div className="border border-[#858D89]/15 bg-[#111513] px-2 py-1.5">
          01 // INGEST &amp; LEXICON
        </div>
        <div className="border border-[#858D89]/15 bg-[#111513] px-2 py-1.5">
          02 // IDENTITY GRAPH
        </div>
        <div className="border border-[#00C853]/30 bg-[#111513] px-2 py-1.5 text-[#00C853]">
          03 // ARX &amp; VERIFY
        </div>
      </div>
    </div>
  );
}

export function AyuMockup() {
  const [scenario, setScenario] = useState<'baseline' | 'deterioration'>('deterioration');

  const data =
    scenario === 'deterioration'
      ? {
          score: 68,
          tier: 'WARNING TIER',
          news2: '3 (Low by threshold alone)',
          qsofa: '1 / 3',
          factors: [
            { name: '3h SpO₂ downward drift (97% → 93%)', pts: '+22' },
            { name: 'Heart rate +26 bpm vs 7-day baseline', pts: '+18' },
            { name: 'Missed critical antihypertensive dose', pts: '+16' },
            { name: 'NEWS2 escalation floor check', pts: '+12' },
          ],
        }
      : {
          score: 14,
          tier: 'STABLE BASELINE',
          news2: '1 (Chronic baseline)',
          qsofa: '0 / 3',
          factors: [
            { name: 'Within 7-day personal HR band', pts: '+4' },
            { name: 'No 3h respiratory trend escalation', pts: '+0' },
            { name: 'All scheduled doses logged', pts: '+0' },
            { name: 'Baseline COPD SpO₂ allowance applied', pts: '+10' },
          ],
        };

  return (
    <div className="border border-[#858D89]/25 bg-[#0A0D0C] p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#858D89]/15 pb-2">
        <span className="font-mono text-[10px] tracking-[0.18em] text-[#858D89]">
          ILLUSTRATIVE INTERFACE // SYNTHETIC PHYSIOLOGY ONLY
        </span>
        <div className="inline-flex border border-[#858D89]/30 bg-[#111513] font-mono text-[9px]">
          <button
            type="button"
            onClick={() => setScenario('deterioration')}
            className={`px-2 py-1 ${
              scenario === 'deterioration'
                ? 'bg-[#00C853] font-semibold text-[#080A09]'
                : 'text-[#929B96]'
            }`}
          >
            DRIFT CASE
          </button>
          <button
            type="button"
            onClick={() => setScenario('baseline')}
            className={`px-2 py-1 ${
              scenario === 'baseline'
                ? 'bg-[#00C853] font-semibold text-[#080A09]'
                : 'text-[#929B96]'
            }`}
          >
            CHRONIC BASELINE
          </button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-12">
        <div className="flex flex-col justify-between border border-[#858D89]/20 bg-[#111513] p-3 sm:col-span-5">
          <div>
            <span className="font-mono text-[9px] tracking-[0.18em] text-[#929B96]">
              AYU RISK INDEX (0–100)
            </span>
            <div className="mt-1 flex items-baseline gap-2">
              <span
                className={`font-display text-5xl font-extrabold ${
                  scenario === 'deterioration' ? 'text-amber-400' : 'text-[#00C853]'
                }`}
              >
                {data.score}
              </span>
              <span className="font-mono text-[10px] text-[#929B96]">/ 100</span>
            </div>
            <span
              className={`mt-1 inline-block font-mono text-[10px] tracking-[0.16em] ${
                scenario === 'deterioration' ? 'text-amber-400' : 'text-[#00C853]'
              }`}
            >
              {data.tier}
            </span>
          </div>
          <div className="mt-3 space-y-1 border-t border-[#858D89]/15 pt-2 font-mono text-[10px] text-[#929B96]">
            <div>NEWS2: <span className="text-[#E8EFEB]">{data.news2}</span></div>
            <div>qSOFA: <span className="text-[#E8EFEB]">{data.qsofa}</span></div>
          </div>
        </div>

        <div className="space-y-1.5 border border-[#858D89]/20 bg-[#080A09] p-3 sm:col-span-7">
          <div className="font-mono text-[9px] tracking-[0.18em] text-[#858D89]">
            NAMED FACTOR CONTRIBUTION
          </div>
          {data.factors.map((f) => (
            <div
              key={f.name}
              className="flex items-center justify-between border-b border-[#858D89]/10 py-1 font-mono text-[11px]"
            >
              <span className="pr-2 text-[#E8EFEB]/90">{f.name}</span>
              <span className="shrink-0 text-[#00C853]">{f.pts}</span>
            </div>
          ))}
          <div className="flex items-center gap-1.5 pt-1 font-mono text-[9px] text-amber-300/90">
            <AlertTriangle className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>Decision support prototype, not medical diagnosis.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function WapasMockup() {
  const [step, setStep] = useState(0);

  const surfaces = [
    {
      icon: Smartphone,
      shortName: 'Android',
      name: 'Android Checker',
      detail:
        'Flags suspicious SMS/call patterns offline and attaches screenshot evidence to community reports.',
      badge: 'ARYAN: SCREENSHOT EVIDENCE + HI/MR/KN',
    },
    {
      icon: Globe,
      shortName: 'Network',
      name: 'Network Feed',
      detail:
        'Aggregates corroborated reports across paired devices and elevates suspicious links or UPI IDs.',
      badge: 'SHARED CORROBORATION',
    },
    {
      icon: Compass,
      shortName: 'Extension',
      name: 'Chrome Extension',
      detail:
        'Intercepts top-level navigation to high-risk phishing domains and explains why it triggered.',
      badge: 'BROWSER INTERCEPTION',
    },
    {
      icon: FileText,
      shortName: 'Recovery',
      name: 'Web Recovery',
      detail:
        'Maps transaction facts against RBI fraud-reporting windows and exports complaint drafts & Evidence Capsules.',
      badge: 'RBI RULES + EVIDENCE CAPSULE',
    },
  ] as const;

  const active = surfaces[step];
  const Icon = active.icon;

  return (
    <div className="border border-[#858D89]/25 bg-[#0A0D0C] p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#858D89]/15 pb-2 font-mono text-[10px] tracking-[0.18em] text-[#858D89]">
        <span>ILLUSTRATIVE WORKFLOW // FOUR-SURFACE DEFENCE</span>
        <span className="text-[#00C853]">AWS SAM + CLIENT APPS</span>
      </div>

      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {surfaces.map((s, idx) => {
          const SIcon = s.icon;
          const isCurrent = idx === step;
          return (
            <button
              key={s.name}
              type="button"
              onClick={() => setStep(idx)}
              className={`flex items-center gap-2 border px-2.5 py-2 text-left font-mono text-[10px] transition-colors ${
                isCurrent
                  ? 'border-[#00C853] bg-[#00C853]/12 text-[#E8EFEB]'
                  : 'border-[#858D89]/20 bg-[#111513] text-[#929B96] hover:text-[#E8EFEB]'
              }`}
            >
              <SIcon className={`h-3.5 w-3.5 shrink-0 ${isCurrent ? 'text-[#00C853]' : ''}`} aria-hidden="true" />
              <span className="whitespace-nowrap">{s.shortName}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-3 border border-[#858D89]/20 bg-[#080A09] p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Icon className="h-4 w-4 text-[#00C853]" aria-hidden="true" />
            <span className="font-display text-lg font-bold uppercase tracking-wide text-[#E8EFEB]">
              0{step + 1} // {active.name}
            </span>
          </div>
          <span className="border border-[#006B3C] bg-[#006B3C]/15 px-2 py-0.5 font-mono text-[9px] tracking-[0.14em] text-[#00C853]">
            {active.badge}
          </span>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-[#929B96]">{active.detail}</p>
      </div>
    </div>
  );
}

export function SyntaxLabMockup() {
  const [checkPrefixConflict, setCheckPrefixConflict] = useState(false);

  return (
    <div className="border border-[#858D89]/25 bg-[#0A0D0C] p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#858D89]/15 pb-2">
        <span className="font-mono text-[10px] tracking-[0.18em] text-[#858D89]">
          CONFIG VALIDATOR // v0.1.2 (NO EXECUTION YET)
        </span>
        <button
          type="button"
          onClick={() => setCheckPrefixConflict((v) => !v)}
          className="border border-[#858D89]/35 bg-[#111513] px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] text-[#E8EFEB] transition-colors hover:border-[#00C853]"
        >
          {checkPrefixConflict ? 'RESTORE VALID JSON' : 'TEST PREFIX CONFLICT'}
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-12">
        <pre className="overflow-x-auto border border-[#858D89]/20 bg-[#080A09] p-3 font-mono text-[11px] leading-relaxed text-[#E8EFEB]/90 sm:col-span-7">
          <code>
{`{
  "name": "MyLanguage",
  "version": "0.1",
  "syntax": {
    "print": "say",
    "variable": "let",
    "input": "ask",
    "assignment": "==",
    "print_open": "${checkPrefixConflict ? '<' : '{'}",
    "print_close": "${checkPrefixConflict ? '<<' : '}'}",
    "comment": "#"
  }
}`}
          </code>
        </pre>

        <div className="flex flex-col justify-between border border-[#858D89]/20 bg-[#111513] p-3 font-mono text-[10px] sm:col-span-5">
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-[#858D89]">
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>python3 engine.py</span>
            </div>

            {checkPrefixConflict ? (
              <div className="border border-red-500/40 bg-red-500/10 p-2 text-red-300">
                <div className="font-semibold">ConfigurationError:</div>
                <p className="mt-1 leading-relaxed">
                  syntax.print_open and syntax.print_close must differ and neither may be a prefix
                  of the other
                </p>
              </div>
            ) : (
              <div className="border border-[#00C853]/40 bg-[#00C853]/10 p-2 text-[#00C853]">
                <div className="flex items-center gap-1.5 font-semibold">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>CONFIG VALIDATED</span>
                </div>
                <p className="mt-1 text-[#E8EFEB]/85">
                  Loaded: MyLanguage (0.1). Program execution is not implemented yet.
                </p>
              </div>
            )}
          </div>

          <div className="mt-3 flex items-center gap-1.5 border-t border-[#858D89]/15 pt-2 text-[9px] text-[#929B96]">
            <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>Lexer / Parser / AST: Roadmap v0.2+</span>
          </div>
        </div>
      </div>
    </div>
  );
}

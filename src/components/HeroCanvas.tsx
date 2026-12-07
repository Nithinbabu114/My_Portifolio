import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

type LensId = 'marketing' | 'analytics' | 'engineering';

interface LensConfig {
  id: LensId;
  label: string;
  headline: string;
  subtitle: string;
  metrics: { key: string; val: string }[];
  waveFreq: number;
  waveAmp: number;
  nodeLabels: string[];
  targetSection: string;
}

const LENSES: LensConfig[] = [
  {
    id: 'marketing',
    label: 'Creative & Campaigns',
    headline: 'Storytelling engineered for social attention',
    subtitle: 'Banners, Instagram & Facebook video scripts, and hospital department positioning at Dive Digital.',
    metrics: [
      { key: 'Formats', val: 'Reels · Banners · Scripts' },
      { key: 'Client Focus', val: 'Mithra Heart Institute' },
      { key: 'Method', val: 'Competitor & Funnel Audit' },
    ],
    waveFreq: 0.012,
    waveAmp: 34,
    nodeLabels: ['Hook', 'Competitor Gap', 'Visual Script', 'Campaign CTA'],
    targetSection: '#work',
  },
  {
    id: 'analytics',
    label: 'Analytics & Anomalies',
    headline: 'Signal clarity across recurring datasets',
    subtitle: 'Structuring performance metrics into decision-ready reports and escalating metric anomalies early.',
    metrics: [
      { key: 'Cadence', val: 'Recurring Client Reports' },
      { key: 'Detection', val: 'Metric Anomaly Escalation' },
      { key: 'Query Layer', val: 'SQL · MySQL · Python' },
    ],
    waveFreq: 0.02,
    waveAmp: 46,
    nodeLabels: ['Ingest', 'Normalize', 'Flag Anomaly', 'Client Brief'],
    targetSection: '#experience',
  },
  {
    id: 'engineering',
    label: 'AI & Marketing Apps',
    headline: 'Custom software where spreadsheets break',
    subtitle: 'End-to-end Python AI compliance validation, MySQL CRM workflows, and Eigent automation prototypes.',
    metrics: [
      { key: 'Flagship App', val: 'Ad Creative Validator' },
      { key: 'Data System', val: 'JavaScript + MySQL CRM' },
      { key: 'AI Stack', val: 'Eigent · Langflow · Activepieces' },
    ],
    waveFreq: 0.016,
    waveAmp: 40,
    nodeLabels: ['Creative Input', 'IP Rule Check', 'Score & Keywords', 'CRM Sync'],
    targetSection: '#work',
  },
];

interface HeroCanvasProps {
  onOpenFeaturedLab: () => void;
}

export function HeroCanvas({ onOpenFeaturedLab }: HeroCanvasProps) {
  const [activeLens, setActiveLens] = useState<LensId>('engineering');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false });

  const current = LENSES.find((l) => l.id === activeLens) ?? LENSES[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawFrame = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (width === 0 || height === 0) return;

      const isDark = document.documentElement.classList.contains('dark');
      ctx.clearRect(0, 0, width, height);

      // Subtle architectural coordinate grid
      const gridSize = 32;
      ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.055)' : 'rgba(13, 13, 15, 0.055)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = gridSize; x < width; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = gridSize; y < height; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Harmonic signal curves responding to discipline + pointer
      const px = pointerRef.current.x;
      const py = pointerRef.current.y;
      const centerY = height * (0.44 + (py - 0.5) * 0.14);

      const curves = [
        {
          amp: current.waveAmp,
          freq: current.waveFreq,
          phase: time * 1.15,
          color: '#2563EB',
          width: 2,
          alpha: 0.95,
        },
        {
          amp: current.waveAmp * 0.62,
          freq: current.waveFreq * 1.35,
          phase: -time * 0.8 + 1.4,
          color: isDark ? '#A1A1AA' : '#52525B',
          width: 1.25,
          alpha: 0.45,
        },
        {
          amp: current.waveAmp * 0.35,
          freq: current.waveFreq * 0.72,
          phase: time * 0.55 + 2.6,
          color: '#2563EB',
          width: 1,
          alpha: 0.3,
        },
      ];

      curves.forEach((curve) => {
        ctx.save();
        ctx.globalAlpha = curve.alpha;
        ctx.strokeStyle = curve.color;
        ctx.lineWidth = curve.width;
        ctx.beginPath();
        for (let x = 0; x <= width; x += 4) {
          const normX = x / width;
          const distFromPointer = Math.abs(normX - px);
          const pointerLift = Math.exp(-distFromPointer * 5.5) * (pointerRef.current.active ? 22 : 8);
          const envelope = Math.sin(normX * Math.PI);
          const y =
            centerY +
            Math.sin(x * curve.freq + curve.phase) * (curve.amp + pointerLift) * envelope +
            Math.cos(x * curve.freq * 0.5 - curve.phase * 0.7) * 8 * envelope;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();
      });

      // Architectural node markers along the primary signal
      const nodeCount = current.nodeLabels.length;
      for (let i = 0; i < nodeCount; i++) {
        const frac = (i + 0.75) / (nodeCount + 0.5);
        const nx = width * frac;
        const envelope = Math.sin(frac * Math.PI);
        const ny =
          centerY +
          Math.sin(nx * current.waveFreq + time * 1.15) * current.waveAmp * envelope +
          Math.cos(nx * current.waveFreq * 0.5 - time * 0.8) * 8 * envelope;

        // Vertical drop line to baseline
        ctx.strokeStyle = isDark ? 'rgba(37, 99, 235, 0.25)' : 'rgba(37, 99, 235, 0.2)';
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 4]);
        ctx.beginPath();
        ctx.moveTo(nx, ny);
        ctx.lineTo(nx, height - 24);
        ctx.stroke();
        ctx.setLineDash([]);

        // Crisp node ring
        ctx.fillStyle = isDark ? '#09090B' : '#FFFFFF';
        ctx.beginPath();
        ctx.arc(nx, ny, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Node label in crisp mono
        ctx.font = '500 11px "JetBrains Mono", monospace';
        ctx.fillStyle = isDark ? '#D4D4D8' : '#27272A';
        ctx.textAlign = 'center';
        ctx.fillText(current.nodeLabels[i], nx, ny - 14);
      }

      if (!prefersReducedMotion) {
        time += 0.018;
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, [current]);

  return (
    <div
      className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
          active: true,
        };
      }}
      onMouseLeave={() => {
        pointerRef.current.active = false;
      }}
    >
      {/* Interactive Discipline Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200/80 px-5 py-4 dark:border-zinc-800/80">
        <div
          role="tablist"
          aria-label="Core discipline lens"
          className="inline-flex items-center gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-900"
        >
          {LENSES.map((lens) => {
            const isActive = lens.id === activeLens;
            return (
              <button
                key={lens.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveLens(lens.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {lens.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onOpenFeaturedLab}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 dark:text-[#60A5FA]"
        >
          <span>Launch AI Ad Lab</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Generative Interactive Signal Canvas */}
      <div className="relative min-h-[250px] flex-1 w-full bg-[#FAFAFA] dark:bg-[#0D0D10]">
        <canvas
          ref={canvasRef}
          aria-label={`Interactive architectural workflow visualization for ${current.label}`}
          className="block h-full w-full min-h-[250px]"
        />
      </div>

      {/* Editorial Caption & Discipline Breakdown */}
      <div className="border-t border-zinc-200/80 p-5 sm:p-6 dark:border-zinc-800/80">
        <div className="mb-4">
          <h2 className="font-display text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            {current.headline}
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {current.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 border-t border-zinc-200/70 pt-4 sm:grid-cols-3 dark:border-zinc-800/70">
          {current.metrics.map((m) => (
            <div key={m.key}>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">{m.key}</div>
              <div className="mt-0.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                {m.val}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import React, { useEffect, useMemo, useState } from 'react';
import { Activity, Clock, Gauge, Server } from 'lucide-react';

interface TelemetrySample {
  throughput: number;
  latencyMs: number;
  uptimePct: number;
  syncRate: number;
}

interface EnterpriseTelemetryWidgetProps {
  variant?: 'compact' | 'dashboard';
}

const INITIAL_HISTORY = [142, 156, 149, 168, 174, 162, 181, 176, 192, 188, 196, 184];

/**
 * Dynamic enterprise telemetry preview displaying rolling throughput, uptime,
 * latency, and sync health with a smooth SVG sparkline.
 * Clearly labeled as a simulated reference feed.
 */
export const EnterpriseTelemetryWidget: React.FC<EnterpriseTelemetryWidgetProps> = ({
  variant = 'compact',
}) => {
  const [history, setHistory] = useState<number[]>(INITIAL_HISTORY);
  const [sample, setSample] = useState<TelemetrySample>({
    throughput: INITIAL_HISTORY[INITIAL_HISTORY.length - 1],
    latencyMs: 24,
    uptimePct: 99.94,
    syncRate: 99.8,
  });

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setHistory((prev) => {
        const last = prev[prev.length - 1] ?? 180;
        const delta = Math.round((Math.random() - 0.46) * 26);
        const nextThroughput = Math.max(115, Math.min(248, last + delta));
        const nextLatency = Math.max(16, Math.min(42, 24 + Math.round((Math.random() - 0.5) * 10)));
        const nextSync = Number((99.4 + Math.random() * 0.55).toFixed(2));
        const nextUptime = Number((99.9 + Math.random() * 0.08).toFixed(2));

        setSample({
          throughput: nextThroughput,
          latencyMs: nextLatency,
          uptimePct: nextUptime,
          syncRate: nextSync,
        });

        return [...prev.slice(1), nextThroughput];
      });
    }, 2200);

    return () => window.clearInterval(timer);
  }, []);

  const sparkline = useMemo(() => {
    const w = 220;
    const h = 44;
    const min = Math.min(...history) - 10;
    const max = Math.max(...history) + 10;
    const range = Math.max(1, max - min);
    const step = w / Math.max(1, history.length - 1);

    const pts = history.map((val, idx) => {
      const x = idx * step;
      const y = h - ((val - min) / range) * (h - 6) - 3;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });

    const linePath = `M ${pts.join(' L ')}`;
    const areaPath = `${linePath} L ${w},${h} L 0,${h} Z`;
    const lastPt = pts[pts.length - 1].split(',');
    return { w, h, linePath, areaPath, lastX: lastPt[0], lastY: lastPt[1] };
  }, [history]);

  if (variant === 'compact') {
    return (
      <div className="w-full max-w-xl rounded-xl bg-dark-surface-container-low/85 backdrop-blur-md border border-dark-outline-variant hover:border-cyan-accent/50 transition-colors p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Activity className="w-3.5 h-3.5 text-cyan-accent" aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium text-dark-on-surface">
              Enterprise Telemetry
            </span>
          </div>
          <span className="font-mono text-[10px] text-dark-outline">
            Simulated Reference Feed
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3 items-center">
          <div className="flex flex-col">
            <span className="font-mono text-[10px] uppercase tracking-wider text-dark-outline">
              Throughput
            </span>
            <span className="font-display text-lg font-bold text-dark-on-surface tabular-nums">
              {sample.throughput}{' '}
              <span className="font-mono text-[10px] font-normal text-info dark:text-cyan-accent">
                req/s
              </span>
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-[10px] uppercase tracking-wider text-dark-outline">
              Uptime
            </span>
            <span className="font-display text-lg font-bold text-success dark:text-emerald-300 tabular-nums">
              {sample.uptimePct.toFixed(2)}%
            </span>
          </div>
          <div className="flex justify-end">
            <svg
              viewBox={`0 0 ${sparkline.w} ${sparkline.h}`}
              className="w-28 h-10 overflow-visible"
              role="img"
              aria-label="Simulated throughput sparkline"
            >
              <defs>
                <linearGradient id="dwpHeroSparkFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={sparkline.areaPath} fill="url(#dwpHeroSparkFill)" />
              <path
                d={sparkline.linePath}
                fill="none"
                stroke="#06B6D4"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx={sparkline.lastX} cy={sparkline.lastY} r="3" fill="#06B6D4" />
            </svg>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-6 flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-dark-outline-variant pb-4">
        <div className="flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-lg bg-cyan-accent/15 border border-cyan-accent/30 text-info dark:text-cyan-accent flex items-center justify-center">
            <Activity className="w-4 h-4" />
          </span>
          <div>
            <h2 className="font-headline text-base font-bold text-dark-on-surface">
              Enterprise System Telemetry
            </h2>
            <p className="text-xs text-dark-on-surface-variant">
              Active API throughput, latency, and rolling availability monitor
            </p>
          </div>
        </div>
        <span className="font-mono text-[10px] px-2.5 py-1 rounded bg-dark-surface-container border border-dark-outline-variant text-dark-outline w-fit">
          Simulated Reference Feed
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-lg bg-dark-section border border-dark-outline-variant p-4 flex flex-col gap-1">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-dark-outline">
            <Gauge className="w-3.5 h-3.5 text-cyan-accent" />
            Throughput
          </span>
          <span className="font-display text-2xl font-bold text-dark-on-surface tabular-nums">
            {sample.throughput}{' '}
            <span className="font-mono text-xs font-normal text-dark-outline">req/s</span>
          </span>
        </div>
        <div className="rounded-lg bg-dark-section border border-dark-outline-variant p-4 flex flex-col gap-1">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-dark-outline">
            <Server className="w-3.5 h-3.5 text-emerald-500" />
            Rolling Uptime
          </span>
          <span className="font-display text-2xl font-bold text-success dark:text-emerald-300 tabular-nums">
            {sample.uptimePct.toFixed(2)}%
          </span>
        </div>
        <div className="rounded-lg bg-dark-section border border-dark-outline-variant p-4 flex flex-col gap-1">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-dark-outline">
            <Clock className="w-3.5 h-3.5 text-electric-blue dark:text-sky-300" />
            p95 Latency
          </span>
          <span className="font-display text-2xl font-bold text-dark-on-surface tabular-nums">
            {sample.latencyMs}{' '}
            <span className="font-mono text-xs font-normal text-dark-outline">ms</span>
          </span>
        </div>
        <div className="rounded-lg bg-dark-section border border-dark-outline-variant p-4 flex flex-col gap-1">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-dark-outline">
            <Activity className="w-3.5 h-3.5 text-cyan-accent" />
            Sync Success
          </span>
          <span className="font-display text-2xl font-bold text-info dark:text-cyan-accent tabular-nums">
            {sample.syncRate.toFixed(2)}%
          </span>
        </div>
      </div>

      <div className="rounded-lg bg-dark-section border border-dark-outline-variant p-4 flex flex-col gap-2">
        <div className="flex items-center justify-between text-[11px] font-mono text-dark-outline">
          <span>Active Throughput Waveform (last 12 intervals)</span>
          <span className="text-info dark:text-cyan-accent tabular-nums">
            Peak: {Math.max(...history)} req/s
          </span>
        </div>
        <svg
          viewBox={`0 0 ${sparkline.w} ${sparkline.h}`}
          className="w-full h-24 overflow-visible"
          preserveAspectRatio="none"
          role="img"
          aria-label="Simulated enterprise throughput waveform"
        >
          <defs>
            <linearGradient id="dwpDashSparkFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={sparkline.areaPath} fill="url(#dwpDashSparkFill)" />
          <path
            d={sparkline.linePath}
            fill="none"
            stroke="#06B6D4"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={sparkline.lastX} cy={sparkline.lastY} r="3.5" fill="#06B6D4" />
        </svg>
      </div>
    </div>
  );
};

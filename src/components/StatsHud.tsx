import React from 'react';
import { BatteryCharging, Brain, Crown, Heart, AlertTriangle } from 'lucide-react';
import { StatEffects, StatKey, Stats } from '../types/game';

interface StatsHudProps {
  stats: Stats;
  previewEffects: StatEffects | null;
  lastDeltas: { key: number; effects: StatEffects } | null;
}

const STAT_META: Array<{
  key: StatKey;
  label: string;
  barColor: string;
  iconBg: string;
  Icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    key: 'nyawa',
    label: 'Nyawa',
    barColor: 'bg-rose-500',
    iconBg: 'bg-rose-100',
    Icon: Heart,
  },
  {
    key: 'kewarasan',
    label: 'Waras',
    barColor: 'bg-violet-500',
    iconBg: 'bg-violet-100',
    Icon: Brain,
  },
  {
    key: 'baterai',
    label: 'Baterai',
    barColor: 'bg-cyan-500',
    iconBg: 'bg-cyan-100',
    Icon: BatteryCharging,
  },
  {
    key: 'gengsi',
    label: 'Gengsi',
    barColor: 'bg-amber-400',
    iconBg: 'bg-amber-100',
    Icon: Crown,
  },
];

export const StatsHud: React.FC<StatsHudProps> = ({
  stats,
  previewEffects,
  lastDeltas,
}) => {
  return (
    <section
      aria-label="Indikator Status Bertahan Hidup"
      className="bg-white border-4 border-slate-900 rounded-2xl shadow-[5px_5px_0px_0px_rgba(15,23,42,1)] px-3 pt-2.5 pb-3"
    >
      <div className="grid grid-cols-4 gap-2">
        {STAT_META.map(({ key, label, barColor, iconBg, Icon }) => {
          const val = Math.max(0, Math.min(100, stats[key]));
          const isLowDanger = val <= 15;
          const isHighDanger = val >= 85;
          const isDanger = isLowDanger || isHighDanger;

          const previewDelta = previewEffects?.[key];
          const hasPreview = typeof previewDelta === 'number' && previewDelta !== 0;
          const isBigPreview = hasPreview && Math.abs(previewDelta) >= 15;

          const lastDelta = lastDeltas?.effects?.[key];
          const hasLastDelta = typeof lastDelta === 'number' && lastDelta !== 0;

          return (
            <div key={key} className="relative flex flex-col items-center">
              {/* Reigns-style Preview Dot Slot (never reveals +/- direction) */}
              <div className="h-5 flex items-center justify-center mb-0.5">
                {hasPreview ? (
                  <span
                    aria-label={`${label} akan terpengaruh (${isBigPreview ? 'efek besar' : 'efek ringan'})`}
                    className={`rounded-full bg-slate-900 border-2 border-amber-300 transition-transform duration-150 ${
                      isBigPreview ? 'w-4 h-4 scale-105' : 'w-2.5 h-2.5 scale-100'
                    }`}
                  />
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-200" aria-hidden="true" />
                )}
              </div>

              {/* Floating Delta Number Popup */}
              {hasLastDelta && lastDeltas && (
                <span
                  key={`${lastDeltas.key}-${key}`}
                  className={`pointer-events-none absolute -top-1 left-1/2 z-20 font-mono text-xs font-extrabold px-1.5 py-0.5 rounded border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] animate-delta-float ${
                    lastDelta > 0
                      ? 'bg-emerald-300 text-slate-900'
                      : 'bg-rose-400 text-white'
                  }`}
                >
                  {lastDelta > 0 ? `+${lastDelta}` : lastDelta}
                </span>
              )}

              {/* Icon Box */}
              <div
                className={`relative w-11 h-11 rounded-xl border-3 border-slate-900 flex items-center justify-center transition-transform duration-150 ${
                  isDanger
                    ? 'bg-red-500 text-white scale-105 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                    : `${iconBg} text-slate-900`
                }`}
              >
                <Icon className="w-5 h-5 stroke-[2.5]" />
                {isDanger && (
                  <AlertTriangle
                    className="w-3.5 h-3.5 text-amber-300 fill-slate-900 absolute -top-1.5 -right-1.5"
                    aria-hidden="true"
                  />
                )}
              </div>

              {/* Label + Numeric Percentage */}
              <div className="mt-1.5 flex items-baseline justify-between w-full px-0.5">
                <span className="text-[11px] font-bold text-slate-700 leading-none truncate">
                  {label}
                </span>
                <span
                  className={`font-mono text-[11px] font-extrabold tabular-nums leading-none ${
                    isDanger ? 'text-red-600' : 'text-slate-900'
                  }`}
                >
                  {val}%
                </span>
              </div>

              {/* Progress Gauge */}
              <div className="mt-1 w-full h-3 bg-slate-100 border-2 border-slate-900 rounded-md overflow-hidden relative">
                {/* 15% and 85% danger threshold ticks */}
                <div className="absolute left-[15%] top-0 bottom-0 w-px bg-slate-900/25 z-10" aria-hidden="true" />
                <div className="absolute left-[85%] top-0 bottom-0 w-px bg-slate-900/25 z-10" aria-hidden="true" />
                <div
                  className={`h-full transition-all duration-300 ease-out ${
                    isDanger ? 'bg-red-500' : barColor
                  }`}
                  style={{ width: `${val}%` }}
                />
              </div>

              {/* Explicit non-color-only Danger Text */}
              <div className="h-3.5 mt-0.5 flex items-center justify-center">
                {isLowDanger && (
                  <span className="text-[9px] font-extrabold tracking-tight text-red-600 leading-none">
                    KRITIS!
                  </span>
                )}
                {isHighDanger && (
                  <span className="text-[9px] font-extrabold tracking-tight text-red-600 leading-none">
                    OVERLOAD!
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

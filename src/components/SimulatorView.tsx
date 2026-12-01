import { useMemo, useState } from 'react';
import type { Platform } from '../types/growth';
import type { CopyBundle } from '../i18n/translations';
import { simulateOrganicGrowth } from '../utils/growthEngine';
import { formatViewCount } from '../utils/videoParser';

interface SimulatorViewProps {
  copy: CopyBundle;
}

export function SimulatorView({ copy }: SimulatorViewProps) {
  const [platform, setPlatform] = useState<Platform>('youtube');
  const [dailyImpressions, setDailyImpressions] = useState(4000);
  const [ctrPercent, setCtrPercent] = useState(7.5);
  const [retentionPercent, setRetentionPercent] = useState(52);
  const [dailyShares, setDailyShares] = useState(25);
  const [uploadsPerWeek, setUploadsPerWeek] = useState(3);

  const result = useMemo(
    () =>
      simulateOrganicGrowth({
        platform,
        dailyImpressions,
        ctrPercent,
        retentionPercent,
        dailyShares,
        uploadsPerWeek,
      }),
    [platform, dailyImpressions, ctrPercent, retentionPercent, dailyShares, uploadsPerWeek]
  );

  // Build responsive SVG polyline & area coordinates
  const chartWidth = 640;
  const chartHeight = 230;
  const padLeft = 52;
  const padRight = 16;
  const padTop = 18;
  const padBottom = 30;
  const innerW = chartWidth - padLeft - padRight;
  const innerH = chartHeight - padTop - padBottom;

  const maxY = Math.max(100, result.total30DayViews);
  const coords = result.points.map((pt, i) => {
    const x = padLeft + (i / (result.points.length - 1)) * innerW;
    const y = padTop + innerH - (pt.cumulativeViews / maxY) * innerH;
    return { x, y, pt };
  });

  const linePath = coords
    .map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L ${(padLeft + innerW).toFixed(1)} ${(padTop + innerH).toFixed(
    1
  )} L ${padLeft.toFixed(1)} ${(padTop + innerH).toFixed(1)} Z`;

  const strokeColor = platform === 'youtube' ? '#DC2626' : '#2563EB';
  const fillColor = platform === 'youtube' ? '#FEE2E2' : '#DBEAFE';

  const milestones = [
    result.points[6],
    result.points[13],
    result.points[20],
    result.points[29],
  ].filter(Boolean);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          {copy.simulator.heading}
        </h1>
        <p className="mt-1 text-sm text-slate-600 max-w-2xl">{copy.simulator.subheading}</p>
      </div>

      {/* Output Summary Strip */}
      <section className="bg-white border border-slate-200 rounded-xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        <div className="p-5">
          <div className="text-xs font-medium text-slate-500">{copy.simulator.total30d}</div>
          <div className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-slate-900">
            {result.total30DayViews.toLocaleString('en-US')}
          </div>
        </div>
        <div className="p-5">
          <div className="text-xs font-medium text-slate-500">{copy.simulator.day30Rate}</div>
          <div className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-slate-900">
            {result.day30Velocity.toLocaleString('en-US')}/d
          </div>
        </div>
        <div className="p-5">
          <div className="text-xs font-medium text-slate-500">{copy.simulator.estSubs}</div>
          <div className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-emerald-700">
            +{result.estimatedSubscribers.toLocaleString('en-US')}
          </div>
        </div>
        <div className="p-5">
          <div className="text-xs font-medium text-slate-500">{copy.simulator.algoMultiplier}</div>
          <div className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-slate-900">
            {result.algorithmBoostFactor.toFixed(2)}x
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Controls Column */}
        <section className="xl:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div>
            <div className="text-sm font-medium text-slate-700 mb-2">
              {copy.simulator.platformLabel}
            </div>
            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setPlatform('youtube')}
                aria-pressed={platform === 'youtube'}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-75 ${
                  platform === 'youtube'
                    ? 'bg-red-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                YouTube
              </button>
              <button
                type="button"
                onClick={() => setPlatform('facebook')}
                aria-pressed={platform === 'facebook'}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-75 ${
                  platform === 'facebook'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Facebook
              </button>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-sm mb-1.5">
              <label htmlFor="sim-impressions" className="font-medium text-slate-700">
                {copy.simulator.impressionsLabel}
              </label>
              <span className="font-mono font-semibold tabular-nums text-slate-900">
                {dailyImpressions.toLocaleString('en-US')}
              </span>
            </div>
            <input
              id="sim-impressions"
              type="range"
              min={500}
              max={50000}
              step={500}
              value={dailyImpressions}
              onChange={(e) => setDailyImpressions(Number(e.target.value))}
              className="w-full accent-slate-900"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-sm mb-1.5">
              <label htmlFor="sim-ctr" className="font-medium text-slate-700">
                {copy.simulator.ctrLabel}
              </label>
              <span className="font-mono font-semibold tabular-nums text-slate-900">
                {ctrPercent.toFixed(1)}%
              </span>
            </div>
            <input
              id="sim-ctr"
              type="range"
              min={1.5}
              max={16}
              step={0.5}
              value={ctrPercent}
              onChange={(e) => setCtrPercent(Number(e.target.value))}
              className="w-full accent-slate-900"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-sm mb-1.5">
              <label htmlFor="sim-retention" className="font-medium text-slate-700">
                {copy.simulator.retentionLabel}
              </label>
              <span className="font-mono font-semibold tabular-nums text-slate-900">
                {retentionPercent}%
              </span>
            </div>
            <input
              id="sim-retention"
              type="range"
              min={20}
              max={85}
              step={1}
              value={retentionPercent}
              onChange={(e) => setRetentionPercent(Number(e.target.value))}
              className="w-full accent-slate-900"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-sm mb-1.5">
              <label htmlFor="sim-shares" className="font-medium text-slate-700">
                {copy.simulator.sharesLabel}
              </label>
              <span className="font-mono font-semibold tabular-nums text-slate-900">
                {dailyShares}
              </span>
            </div>
            <input
              id="sim-shares"
              type="range"
              min={0}
              max={150}
              step={5}
              value={dailyShares}
              onChange={(e) => setDailyShares(Number(e.target.value))}
              className="w-full accent-slate-900"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-sm mb-1.5">
              <label htmlFor="sim-uploads" className="font-medium text-slate-700">
                {copy.simulator.uploadsLabel}
              </label>
              <span className="font-mono font-semibold tabular-nums text-slate-900">
                {uploadsPerWeek}
              </span>
            </div>
            <input
              id="sim-uploads"
              type="range"
              min={1}
              max={7}
              step={1}
              value={uploadsPerWeek}
              onChange={(e) => setUploadsPerWeek(Number(e.target.value))}
              className="w-full accent-slate-900"
            />
          </div>
        </section>

        {/* Chart & Checkpoints Column */}
        <div className="xl:col-span-7 space-y-6">
          <section className="bg-white border border-slate-200 rounded-xl p-6">
            <div className="mb-4">
              <h2 className="text-base font-semibold text-slate-900">
                {copy.simulator.chartTitle}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">{copy.simulator.chartSub}</p>
            </div>

            <div className="w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                className="w-full h-auto min-w-[420px]"
                role="img"
                aria-label={copy.simulator.chartTitle}
              >
                {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                  const y = padTop + innerH * (1 - frac);
                  const val = Math.round(maxY * frac);
                  return (
                    <g key={frac}>
                      <line
                        x1={padLeft}
                        y1={y}
                        x2={padLeft + innerW}
                        y2={y}
                        stroke="#E2E8F0"
                        strokeDasharray={frac === 0 ? undefined : '3 3'}
                      />
                      <text
                        x={padLeft - 8}
                        y={y + 4}
                        textAnchor="end"
                        fill="#64748B"
                        fontSize="10"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {formatViewCount(val)}
                      </text>
                    </g>
                  );
                })}

                <path d={areaPath} fill={fillColor} opacity={0.55} />
                <path
                  d={linePath}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />

                {[1, 10, 20, 30].map((d) => {
                  const point = coords[d - 1];
                  if (!point) return null;
                  return (
                    <g key={d}>
                      <circle cx={point.x} cy={point.y} r="3.5" fill={strokeColor} />
                      <text
                        x={point.x}
                        y={chartHeight - 8}
                        textAnchor="middle"
                        fill="#64748B"
                        fontSize="10"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        D{d}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </section>

          <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-sm font-semibold text-slate-900">
                {copy.simulator.milestoneTitle}
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
              {milestones.map((m) => (
                <div key={m.day} className="p-4">
                  <div className="text-xs text-slate-500">
                    {copy.simulator.dayLabel} {m.day}
                  </div>
                  <div className="mt-1 text-lg font-bold font-mono tabular-nums text-slate-900">
                    {formatViewCount(m.cumulativeViews)}
                  </div>
                  <div className="mt-0.5 text-xs font-mono tabular-nums text-slate-500">
                    +{formatViewCount(m.dailyViews)}/d
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

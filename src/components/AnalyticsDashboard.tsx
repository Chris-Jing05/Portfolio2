"use client";

import { useId, useState } from "react";
import { Info } from "lucide-react";
import { dashboard } from "@/data/strategy";
import type { DashboardSeries } from "@/types";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const W = 320;
const H = 120;
const PAD = 6;

function fmt(n: number) {
  return Number.isInteger(n) ? n.toLocaleString() : n.toFixed(1);
}

/** One small-multiple chart: single series, single axis, hover readout. */
function MiniChart({ series }: { series: DashboardSeries }) {
  const [hover, setHover] = useState<number | null>(null);
  const titleId = useId();
  const max = Math.max(...series.data) * 1.1;
  const step = (W - PAD * 2) / (series.data.length - 1);
  const barW = (W - PAD * 2) / series.data.length;
  const y = (v: number) => H - (v / max) * (H - PAD);
  const points = series.data.map((v, i) => [PAD + i * step, y(v)] as const);
  const path = points.map(([x, py], i) => `${i ? "L" : "M"}${x},${py}`).join(" ");
  const shown = hover ?? series.data.length - 1;

  return (
    <figure className="border-t border-white/15 pt-4">
      <figcaption className="flex items-start justify-between gap-4">
        <div>
          <p id={titleId} className="eyebrow text-white/60">{series.label}</p>
          <p className="text-display mt-2 text-4xl tracking-[-0.03em] text-paper">{series.value}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-paper tabular-nums">{series.change}</p>
          <p className="eyebrow mt-1 text-[0.6rem] text-white/40">vs prev. period</p>
        </div>
      </figcaption>

      <div className="relative mt-5">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-28 w-full overflow-visible"
          role="img"
          aria-labelledby={titleId}
          onMouseLeave={() => setHover(null)}
        >
          <line x1={0} x2={W} y1={H} y2={H} stroke="currentColor" className="text-white/20" strokeWidth={1} />
          {series.type === "bar"
            ? series.data.map((v, i) => {
                const x = PAD + i * barW + 2;
                const h = H - y(v);
                return (
                  <path
                    key={i}
                    d={`M${x},${H} V${H - h + 3} Q${x},${H - h} ${x + 3},${H - h} H${x + barW - 7} Q${x + barW - 4},${H - h} ${x + barW - 4},${H - h + 3} V${H} Z`}
                    className={hover === null || hover === i ? "fill-accent" : "fill-accent/35"}
                  />
                );
              })
            : (
              <>
                <path d={path} fill="none" stroke="#C8F560" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                <line x1={points[shown][0]} x2={points[shown][0]} y1={0} y2={H} stroke="currentColor" className="text-white/25" strokeDasharray="2 3" />
                <circle cx={points[shown][0]} cy={points[shown][1]} r={4.5} fill="#C8F560" stroke="#171717" strokeWidth={2} />
              </>
            )}
          {/* Invisible hit targets, wider than the marks */}
          {series.data.map((_, i) => (
            <rect
              key={i}
              x={series.type === "bar" ? PAD + i * barW : PAD + i * step - step / 2}
              width={series.type === "bar" ? barW : step}
              y={0}
              height={H}
              fill="transparent"
              onMouseEnter={() => setHover(i)}
            />
          ))}
        </svg>
        <div className="mt-2 flex justify-between text-[0.65rem] text-white/40 tabular-nums">
          <span>{MONTHS[0]}</span>
          <span className="text-white/80">
            {MONTHS[shown]} · {fmt(series.data[shown])}
          </span>
          <span>{MONTHS[MONTHS.length - 1]}</span>
        </div>
      </div>

      {/* Table view for screen readers */}
      <table className="sr-only">
        <caption>{series.label} by month (illustrative data)</caption>
        <tbody>
          {series.data.map((v, i) => (
            <tr key={i}>
              <th scope="row">{MONTHS[i]}</th>
              <td>{fmt(v)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

export function AnalyticsDashboard() {
  return (
    <div className="on-dark bg-ink p-5 text-paper md:p-10">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow text-white/50">Example reporting dashboard</p>
          <h3 className="text-display mt-2 text-3xl md:text-5xl">Campaign performance, 12 months</h3>
        </div>
        <p className="inline-flex items-center gap-2 self-start border border-accent px-3 py-2 text-xs font-medium text-accent">
          <Info className="h-3.5 w-3.5" aria-hidden />
          Illustrative placeholder data — not real results
        </p>
      </div>
      <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {dashboard.map((s) => (
          <MiniChart key={s.id} series={s} />
        ))}
      </div>
    </div>
  );
}

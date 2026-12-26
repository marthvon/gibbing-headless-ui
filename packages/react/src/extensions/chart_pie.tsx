"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useState } from "react";
import type { ChartMark } from "../_internal/chart";
import { isActive, type ArcMark } from "../_internal/chart_frame";
import { ChartSheetBox, awayFrom, useBeforePaint, useChartLayer, useMarkState, useSignal, type ChartLayerProps } from "../_internal/chart_context";
import { buildPie } from "../_internal/chart_pie";
import { ArcTween, discBox, drawArc, type ChartArc } from "../_internal/chart_shape";
import { discStyle, sliceSpot, sliceStyle } from "../_internal/chart_style";

export type ChartPieProps<T> = Omit<ChartLayerProps<T>, "name" | "itemKey"> & {
  inner?: number;
  outer?: number;
  start?: number;
  end?: number;
  gap?: number;
  corner?: number;
  total?: number;
  track?: boolean;
  label?: boolean | ((slice: ChartMark<T>) => ReactNode);
  labelAt?: "outside" | "inside";
  slice?: (slice: ChartMark<T>) => ReactNode;
  sliceClass?: (slice: ChartMark<T>) => string | undefined;
  center?: ReactNode | ((slice: ChartMark<T> | null) => ReactNode);
};

function seed(arc: ChartArc, before: ChartArc | undefined): ChartArc {
  const at = before?.end ?? arc.start;
  return { ...arc, start: at, end: at };
}

export default function ChartPie<T = any>({
  data, x, y, color, quiet, transition, className, inner = 0, label, labelAt = "inside", outer = label && labelAt === "outside" ? 0.8 : 1, start, end, gap = 0.015, corner = 0, total, track, slice, sliceClass, center
}: ChartPieProps<T>) {
  const sheet = useChartLayer({ kind: "custom", mark: "slice", data, x, y, color, quiet, build: buildPie, inner, outer, start, end, total });
  const { hover, focus } = useMarkState(sheet);
  const { id, frame, ref, layer } = sheet;
  const [tween] = useState(() => new ArcTween());
  const arcs = useSignal(tween.arcs);
  const disc = layer?.disc;
  const marks = (layer?.marks ?? []) as readonly ArcMark[];
  const arcOf = (mark: ArcMark) => arcs.get(mark.key) ?? mark.arc;
  const wedge = (arc: ChartArc) => drawArc(arc, marks.length > 1 ? gap : 0, corner);
  const spot = (arc: ChartArc) => sliceSpot(arc, disc!, labelAt === "inside");
  const chosen = marks.find((mark) => isActive(id, mark, hover));
  const text = (mark: ArcMark) => (label === true ? mark.label : label ? label({ ...mark, active: mark === chosen }) : null);

  useBeforePaint(() => {
    if (layer) tween.to(new Map(marks.map(({ key, arc }) => [key, arc])), ref.current!, frame.glide, { seed, path: wedge, label: spot, live: !!slice });
  });
  useEffect(() => () => tween.stop(), [tween]);

  return (
    <ChartSheetBox sheet={sheet} transition={transition} className={className}>
      {disc ? (
        <>
          <svg className="chart-svg chart-svg-sweep" viewBox={discBox(disc)} preserveAspectRatio="none" aria-hidden="true">
            {track ? <path className="chart-track" d={drawArc({ start: disc.start, end: disc.end, inner: disc.inner, outer: disc.outer }, 0, corner)} /> : null}
            {marks.map((mark) => {
              const shown = { ...mark, active: mark === chosen, path: wedge(arcOf(mark)) };
              return (
                <g key={mark.key} className="chart-slice" style={sliceStyle(mark) as CSSProperties} data-key={mark.key} data-active={shown.active || undefined} data-away={awayFrom(focus, mark.series)}>
                  {slice ? slice(shown) : <path d={shown.path} className={sliceClass?.(shown)} />}
                </g>
              );
            })}
          </svg>
          {label ? marks.map((mark) => {
            const words = text(mark);
            return words === null || words === undefined ? null : (
              <span key={mark.key} className="chart-pie-label" data-key={mark.key} data-at={labelAt} style={{ ...sliceStyle(mark), ...spot(arcOf(mark)) } as CSSProperties} data-away={awayFrom(focus, mark.series)}>{words}</span>
            );
          }) : null}
          {center ? <div className="chart-pie-center" style={discStyle(disc) as CSSProperties}>{typeof center === "function" ? center(chosen ? { ...chosen, active: true } : null) : center}</div> : null}
        </>
      ) : null}
    </ChartSheetBox>
  );
}

"use client";

import type { CSSProperties, ReactNode } from "react";
import { useRef } from "react";
import type { ChartFormat, ChartValue } from "../_internal/chart";
import { fitTicks, tickValues } from "../_internal/chart_frame";
import { useBeforePaint, useChartLayer, useSignal } from "../_internal/chart_context";
import { slotKey } from "../_internal/chart_scale";
import { discBox } from "../_internal/chart_shape";
import { discStyle, roundTicks } from "../_internal/chart_style";
import { ChartSide } from "../presets.client";
import { ify, type Content } from "../utils";

export type ChartTick = { value: ChartValue; label: string; index: number };

export type ChartAxisProps = {
  side?: ChartSide;
  ticks?: number | readonly ChartValue[];
  format?: ChartFormat;
  grid?: boolean;
  line?: boolean;
  inside?: boolean;
  title?: Content;
  tick?: (tick: ChartTick) => ReactNode;
  className?: string;
  gridClass?: string;
  tickClass?: (tick: ChartTick) => string | undefined;
};

export default function ChartAxis({ side = ChartSide.LEFT, ticks, format, grid, line, inside, title, tick, className, gridClass, tickClass }: ChartAxisProps) {
  const along = side === ChartSide.LEFT || side === ChartSide.RIGHT ? "y" : "x";
  const { frame, ref, view } = useChartLayer({ kind: "axis", mark: "", side: along });
  const size = useSignal(frame.size);
  const axis = view?.[along];
  const values = axis && !view.empty ? tickValues(axis, ticks, along, size) : [];
  const labels = axis ? (format ? values.map(format) : axis.labels(values)) : [];
  const ruled = grid ?? (along !== view?.shared && view?.ruled !== false);
  const based = line ?? (along === view?.shared && view.based);
  const disc = view?.disc;
  const at = values.map((value) => axis!.at(value));
  const fitted = useRef("");

  useBeforePaint(() => {
    if (!ref.current || disc) return;
    const wanted = `${size.width} ${size.height} ${labels.join("|")} ${at.join("|")}`;
    if (wanted === fitted.current) return;
    fitted.current = wanted;
    fitTicks(ref.current, at, along);
  });

  const content = (index: number) => {
    const entry = { value: values[index], label: labels[index], index };
    return tick ? tick(entry) : entry.label;
  };
  const tickStyle = (index: number) => tickClass?.({ value: values[index], label: labels[index], index });

  if (view && axis && disc) {
    const rounds = roundTicks(view, axis, along, values, labels);
    return (
      <div ref={ref} className={ify("chart-grid", gridClass)}>
        <div className="chart-disc" style={discStyle(disc) as CSSProperties}>
          {grid ?? true ? (
            <svg className="chart-svg" viewBox={discBox(disc)} preserveAspectRatio="none" aria-hidden="true">
              {rounds.map(({ key, path }) => (path ? <path key={key} className="chart-ring" d={path} /> : null))}
            </svg>
          ) : null}
          {rounds.map(({ key, style }, index) => (
            <span key={key} className={ify("chart-tick-round", tickStyle(index), className)} data-along={along} style={style as CSSProperties}>{content(index)}</span>
          ))}
        </div>
      </div>
    );
  }
  return (
    <>
      <div className={ify("chart-grid", gridClass)} aria-hidden="true">
        {ruled ? values.map((value, index) => <div key={slotKey(value)} className="chart-grid-line" data-along={along} style={{ "--chart-at": at[index] } as CSSProperties} />) : null}
        {view && based ? <div className="chart-grid-line" data-along={along === "x" ? "y" : "x"} data-strong="" style={{ "--chart-at": view[along === "x" ? "y" : "x"].base } as CSSProperties} /> : null}
      </div>
      <div ref={ref} className={ify("chart-axis", side, className)} data-inside={inside || undefined} aria-hidden="true">
        {title ? typeof title === "string" ? <span className="chart-axis-title">{title}</span> : title() : null}
        {values.map((value, index) => (
          <span key={slotKey(value)} className={ify("chart-tick", tickStyle(index))} data-tick="" style={{ "--chart-at": at[index] } as CSSProperties}>{content(index)}</span>
        ))}
      </div>
    </>
  );
}

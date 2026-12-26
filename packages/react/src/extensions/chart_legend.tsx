"use client";

import type { CSSProperties, ReactNode } from "react";
import type { ChartSeries } from "../_internal/chart";
import { awayFrom, useChart, useSignal } from "../_internal/chart_context";
import { rampStyle } from "../_internal/chart_style";
import { ChartLegendPreset } from "../presets.client";
import { ify } from "../utils";

export type { ChartSeries } from "../_internal/chart";

export type ChartLegendProps = {
  preset?: ChartLegendPreset;
  toggle?: boolean;
  item?: (series: ChartSeries) => ReactNode;
  className?: string;
  itemClass?: (series: ChartSeries) => string | undefined;
};

export default function ChartLegend({ preset = ChartLegendPreset.TOP, toggle, item, className, itemClass }: ChartLegendProps) {
  const frame = useChart();
  const view = useSignal(frame.view);
  const focus = useSignal(frame.focus);
  if (!view || (!view.series.length && !view.ramp)) return null;
  const { series, ramp } = view;

  return (
    <ul className={ify("chart-legend", preset, className)} onPointerLeave={() => frame.focus.set(null)}>
      {series.map((entry) => {
        const content = item ? item(entry) : (
          <>
            <span className="chart-legend-key" data-mark={entry.mark} style={{ "--chart-color": entry.color } as CSSProperties} aria-hidden="true" />
            <span className="chart-legend-name">{entry.name}</span>
          </>
        );
        const over = () => frame.focus.set(entry.hidden ? null : entry.name);
        const shared = { className: ify("chart-legend-item", itemClass?.(entry)), "data-away": awayFrom(focus, entry.name), onPointerEnter: over };
        return (
          <li key={entry.name}>
            {toggle ? <button type="button" {...shared} aria-pressed={!entry.hidden} aria-label={frame.messages.toggle(entry.name)} onFocus={over} onBlur={() => frame.focus.set(null)} onClick={() => frame.toggle(entry.name)}>{content}</button> : <span {...shared}>{content}</span>}
          </li>
        );
      })}
      {ramp ? (
        <li className="chart-ramp">
          <span>{ramp.low}</span>
          <span className="chart-ramp-bar" style={rampStyle(ramp) as CSSProperties} aria-hidden="true" />
          <span>{ramp.high}</span>
        </li>
      ) : null}
    </ul>
  );
}

"use client";

import type { CSSProperties, ReactNode } from "react";
import { memo, useEffect, useState } from "react";
import type { BarMark, ChartField, ChartMark } from "../_internal/chart";
import { isActive } from "../_internal/chart_frame";
import { ChartSheetBox, awayFrom, useBeforePaint, useChartLayer, useMarkState, useSignal, withActive, type ChartLayerProps } from "../_internal/chart_context";
import { ArcTween, discBox, drawArc, type ChartArc } from "../_internal/chart_shape";
import { barArc, barStyle } from "../_internal/chart_style";
import { ChartBarPreset } from "../presets.client";
import { ify } from "../utils";

export type ChartBarsProps<T> = ChartLayerProps<T> & {
  stack?: boolean | string;
  overlay?: boolean;
  colorBy?: ChartField<T>;
  size?: number;
  track?: boolean;
  preset?: ChartBarPreset;
  label?: boolean | ((bar: ChartMark<T>) => ReactNode);
  labelAt?: "end" | "inside" | "middle";
  bar?: (bar: ChartMark<T>) => ReactNode;
  barClass?: (bar: ChartMark<T>) => string | undefined;
};

type BarParts<T> = Pick<ChartBarsProps<T>, "label" | "bar" | "barClass"> & { at: "end" | "inside" | "middle"; size: number };

const Bar = memo(function Bar({ mark, active, away, size, label, at, bar, barClass }: BarParts<any> & { mark: BarMark; active: boolean; away: true | undefined }) {
  const shown = withActive(mark, active);
  const text = label === true ? mark.label : label ? label(shown) : null;
  return (
    <div
      className="chart-bar"
      style={barStyle(mark, size) as CSSProperties}
      data-key={mark.key}
      data-side={mark.side}
      data-spanned={mark.spanned || undefined}
      data-joined={mark.joined || undefined}
      data-solid={(!bar && mark.from === mark.base) || undefined}
      data-active={active || undefined}
      data-away={away}
    >
      {bar ? bar(shown) : <div className={ify("chart-bar-fill", barClass?.(shown))} />}
      {text === null || text === undefined ? null : <span className="chart-bar-label" data-at={at}>{at === "end" ? text : <span className="chart-fit">{text}</span>}</span>}
    </div>
  );
});

export default function ChartBars<T = any>({
  data, x, y, itemKey, name, color, quiet, transition, className, stack, overlay, colorBy, size = 1, track, preset = ChartBarPreset.ROUND, label, labelAt, bar, barClass
}: ChartBarsProps<T>) {
  const at = labelAt ?? (stack ? "middle" : "end");
  const sheet = useChartLayer({ kind: "bars", mark: "bar", data, x, y, itemKey, name, color, quiet, stack, overlay, colorBy, labelled: !!label && at === "end" });
  const { hover, focus } = useMarkState(sheet);
  const { id, frame, ref, view, layer } = sheet;
  const [tween] = useState(() => new ArcTween());
  const turning = useSignal(tween.arcs);
  const marks = (layer?.marks ?? []) as readonly BarMark[];
  const disc = layer?.disc;
  const up = view?.shared !== "y";
  const rounds = new Map(view && disc ? marks.map((mark) => [mark.key, barArc(mark, disc, view.shared, size)]) : []);
  const corner = preset === ChartBarPreset.PILL ? 1 : preset === ChartBarPreset.ROUND ? 0.02 : 0;
  const path = (arc: ChartArc) => drawArc(arc, up ? 0.01 : 0, corner);

  useBeforePaint(() => {
    if (disc) tween.to(rounds, ref.current!, frame.glide, { seed: (arc) => (up ? { ...arc, outer: arc.inner } : { ...arc, end: arc.start }), path, live: !!bar });
  });
  useEffect(() => () => tween.stop(), [tween]);

  if (view && disc) {
    return (
      <ChartSheetBox sheet={sheet} transition={transition} className={className}>
        <svg className="chart-svg chart-svg-sweep" viewBox={discBox(disc)} preserveAspectRatio="none" aria-hidden="true">
          {track ? marks.map((mark) => <path key={mark.key} className="chart-track" d={path(barArc(mark, disc, view.shared, size, true))} />) : null}
          {marks.map((mark) => {
            const shown = { ...mark, path: path(turning.get(mark.key) ?? rounds.get(mark.key)!), active: isActive(id, mark, hover) };
            return (
              <g key={mark.key} className="chart-slice" style={barStyle(mark, size) as CSSProperties} data-key={mark.key} data-active={shown.active || undefined} data-away={awayFrom(focus, mark.series)}>
                {bar ? bar(shown) : <path d={shown.path} className={barClass?.(shown)} />}
              </g>
            );
          })}
        </svg>
      </ChartSheetBox>
    );
  }
  return (
    <ChartSheetBox sheet={sheet} transition={transition} className={ify(up ? "chart-bars-up" : "chart-bars-across", preset, className)}>
      {track ? marks.map((mark) => (
        <div key={mark.key} className="chart-bar chart-bar-track" style={barStyle({ ...mark, from: mark.base, to: up ? 0 : 1 }, size) as CSSProperties} data-side={mark.side} aria-hidden="true"><div className="chart-bar-fill" /></div>
      )) : null}
      {marks.map((mark) => <Bar key={mark.key} mark={mark} active={isActive(id, mark, hover)} away={awayFrom(focus, mark.series)} size={size} label={label} at={at} bar={bar} barClass={barClass} />)}
    </ChartSheetBox>
  );
}

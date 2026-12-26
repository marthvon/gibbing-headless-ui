"use client";

import type { CSSProperties, ReactNode } from "react";
import { memo } from "react";
import type { ChartField, ChartMark, PlacedMark } from "../_internal/chart";
import { isActive } from "../_internal/chart_frame";
import { ChartSheetBox, awayFrom, useChartLayer, useMarkState, withActive, type ChartLayerProps, type ChartValueField } from "../_internal/chart_context";
import type { ChartDisc } from "../_internal/chart_scale";
import { dotStyle } from "../_internal/chart_style";
import { ify } from "../utils";

export type ChartDotsProps<T> = ChartLayerProps<T> & {
  value?: ChartValueField<T>;
  colorBy?: ChartField<T>;
  sizes?: readonly [number, number];
  stack?: boolean | string;
  label?: boolean | ((dot: ChartMark<T>) => ReactNode);
  dot?: (dot: ChartMark<T>) => ReactNode;
  dotClass?: (dot: ChartMark<T>) => string | undefined;
};

const Dot = memo(function Dot({ mark, active, away, disc, label, dot, dotClass }: Pick<ChartDotsProps<any>, "label" | "dot" | "dotClass"> & { mark: PlacedMark; active: boolean; away: true | undefined; disc: ChartDisc | null }) {
  const shown = withActive(mark, active);
  const text = label === true ? mark.label : label ? label(shown) : null;
  return (
    <div className="chart-dot" style={dotStyle(mark, disc) as CSSProperties} data-active={active || undefined} data-away={away}>
      {dot ? dot(shown) : <div className={ify("chart-dot-fill", dotClass?.(shown))} data-sized={mark.reach > 0 || undefined} />}
      {text === null || text === undefined ? null : <span className="chart-dot-label">{text}</span>}
    </div>
  );
});

export default function ChartDots<T = any>({ data, x, y, itemKey, name, color, quiet, transition, className, value, colorBy, sizes, stack, label, dot, dotClass }: ChartDotsProps<T>) {
  const sheet = useChartLayer({ kind: "dots", mark: "dots", data, x, y, itemKey, name, color, quiet, value, colorBy, stack, low: sizes?.[0], high: sizes?.[1], labelled: !!label });
  const { hover, focus } = useMarkState(sheet);
  const { id, layer } = sheet;
  return (
    <ChartSheetBox sheet={sheet} transition={transition} className={className}>
      {layer?.marks.map((mark) => <Dot key={mark.key} mark={mark} active={isActive(id, mark, hover)} away={awayFrom(focus, mark.series)} disc={layer.disc} label={label} dot={dot} dotClass={dotClass} />)}
    </ChartSheetBox>
  );
}

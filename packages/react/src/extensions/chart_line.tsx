"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import type { ChartMark } from "../_internal/chart";
import { isActive } from "../_internal/chart_frame";
import { ChartSheetBox, awayFrom, useBeforePaint, useChartLayer, useMarkState, useSignal, withActive, type ChartLayerProps } from "../_internal/chart_context";
import { PLOT_BOX, PathTween, discBox, drawPath, type ChartCurve, type PathPoints } from "../_internal/chart_shape";
import { dotStyle } from "../_internal/chart_style";
import type { ChartArea } from "../presets.client";
import { ify } from "../utils";

export type { ChartCurve } from "../_internal/chart_shape";
export type ChartPath<T = any> = { path: string; area: string; name: string; color: string; marks: readonly ChartMark<T>[] };

export type ChartLineProps<T> = ChartLayerProps<T> & {
  curve?: ChartCurve;
  area?: ChartArea;
  stack?: boolean | string;
  connectNulls?: boolean;
  dots?: "hover" | "always" | "none";
  label?: boolean | ((point: ChartMark<T>) => ReactNode);
  line?: (line: ChartPath<T>) => ReactNode;
  dot?: (point: ChartMark<T>) => ReactNode;
  lineClass?: string;
  areaClass?: string;
  dotClass?: (point: ChartMark<T>) => string | undefined;
};

const NONE: PathPoints = [];

export default function ChartLine<T = any>({
  data, x, y, itemKey, name, color, quiet, transition, className, curve = "linear", area, stack, connectNulls, dots = "hover", label, line, dot, lineClass, areaClass, dotClass
}: ChartLineProps<T>) {
  const sheet = useChartLayer({ kind: "line", mark: area ? "area" : "line", data, x, y, itemKey, name, color, quiet, stack, filled: !!area, connect: connectNulls, labelled: !!label });
  const { hover, focus } = useMarkState(sheet);
  const { id, frame, ref, view, layer } = sheet;
  const [tween] = useState(() => new PathTween());
  const points = useSignal(tween.points);
  const disc = layer?.disc ?? null;
  const shared = view?.shared ?? null;
  const drawn = line ? points : (layer?.line ?? NONE);
  const path = useMemo(() => drawPath(drawn, curve, shared, disc), [drawn, curve, shared, disc]);

  useBeforePaint(() => {
    if (layer) tween.to(layer.line, ref.current!, frame.glide, { curve, shared, disc, live: !!line });
  });
  useEffect(() => () => tween.stop(), [tween]);

  const svg = (kind: string, content: ReactNode) => (
    <svg className={ify("chart-svg", kind, disc && "chart-svg-sweep")} style={{ "--chart-color": layer?.color } as CSSProperties} viewBox={disc ? discBox(disc) : PLOT_BOX} preserveAspectRatio="none" aria-hidden="true" data-away={awayFrom(focus, layer?.name ?? "")}>
      {content}
    </svg>
  );
  return (
    <ChartSheetBox sheet={sheet} transition={transition} shared className={ify("chart-line-layer", area, className)}>
      {layer && area && !line ? svg("chart-svg-area", <path className={ify("chart-area", areaClass)} d={path.area} />) : null}
      {layer ? svg("chart-svg-line", line ? line({ path: path.line, area: path.area, name: layer.name, color: layer.color, marks: layer.marks }) : <path className={ify("chart-line", lineClass)} d={path.line} />) : null}
      {layer?.marks.map((mark) => {
        const active = isActive(id, mark, hover);
        const shown = withActive(mark, active);
        const text = label === true ? mark.label : label ? label(shown) : null;
        const dotted = dots === "always" || (mark as unknown as { lone: boolean }).lone || (dots === "hover" && active);
        if (!dotted && (text === null || text === undefined)) return null;
        return (
          <div key={mark.key} className="chart-dot" style={dotStyle(mark, disc) as CSSProperties} data-key={mark.key} data-active={active || undefined} data-transient={dots !== "always" || undefined} data-away={awayFrom(focus, mark.series)}>
            {dotted ? (dot ? dot(shown) : <div className={ify("chart-dot-fill", dotClass?.(shown))} />) : null}
            {text === null || text === undefined ? null : <span className="chart-dot-label">{text}</span>}
          </div>
        );
      })}
    </ChartSheetBox>
  );
}

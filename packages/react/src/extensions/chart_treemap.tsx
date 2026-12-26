"use client";

import type { CSSProperties, ReactNode } from "react";
import type { CellMark, ChartField, ChartMark } from "../_internal/chart";
import { ChartSheetBox, awayFrom, useChart, useChartLayer, useMarkState, useSignal, withActive, type ChartLayerProps } from "../_internal/chart_context";
import { isActive } from "../_internal/chart_frame";
import { cellStyle } from "../_internal/chart_style";
import { buildTreemap } from "../_internal/chart_treemap";
import { ify } from "../utils";

export type ChartTreemapProps<T> = Omit<ChartLayerProps<T>, "itemKey"> & {
  colorBy?: ChartField<T>;
  label?: boolean | ((tile: ChartMark<T>) => ReactNode);
  tile?: (tile: ChartMark<T>) => ReactNode;
  tileClass?: (tile: ChartMark<T>) => string | undefined;
};

export default function ChartTreemap<T = any>({ data, x, y, name, color, quiet, transition, className, colorBy, label, tile, tileClass }: ChartTreemapProps<T>) {
  const { width, height } = useSignal(useChart().size);
  const ratio = height ? Math.round((width / height) * 4) / 4 || 0.25 : undefined;
  const sheet = useChartLayer({ kind: "custom", mark: "cell", data, x, y, name, color, quiet, colorBy, build: buildTreemap, ratio });
  const { hover, focus } = useMarkState(sheet);
  const { id, layer } = sheet;
  return (
    <ChartSheetBox sheet={sheet} transition={transition} className={ify("chart-treemap", className)}>
      {((layer?.marks ?? []) as readonly CellMark[]).map((mark) => {
        const active = isActive(id, mark, hover);
        const shown = withActive(mark, active);
        return (
          <div key={mark.key} className="chart-tile" style={cellStyle(mark) as CSSProperties} data-active={active || undefined} data-away={awayFrom(focus, mark.series)}>
            {tile ? tile(shown) : <div className={ify("chart-tile-fill", tileClass?.(shown))}>{label === true ? <span className="chart-tile-label">{mark.heading}</span> : label ? label(shown) : null}</div>}
          </div>
        );
      })}
    </ChartSheetBox>
  );
}

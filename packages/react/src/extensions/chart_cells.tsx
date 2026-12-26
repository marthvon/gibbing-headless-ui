"use client";

import type { CSSProperties, ReactNode } from "react";
import { memo } from "react";
import type { CellMark, ChartMark } from "../_internal/chart";
import { isActive } from "../_internal/chart_frame";
import { ChartSheetBox, useChartLayer, useMarkState, withActive, type ChartLayerProps, type ChartValueField } from "../_internal/chart_context";
import { cellStyle } from "../_internal/chart_style";
import { ify } from "../utils";

export type ChartCell<T = any> = ChartMark<T> & { heat: number; cold: boolean };

export type ChartCellsProps<T> = ChartLayerProps<T> & {
  value: ChartValueField<T>;
  range?: readonly [number | undefined, number | undefined];
  middle?: number;
  label?: boolean | ((cell: ChartCell<T>) => ReactNode);
  cell?: (cell: ChartCell<T>) => ReactNode;
  cellClass?: (cell: ChartCell<T>) => string | undefined;
};

const Cell = memo(function Cell({ mark, active, label, cell, cellClass }: Pick<ChartCellsProps<any>, "label" | "cell" | "cellClass"> & { mark: CellMark; active: boolean }) {
  const shown = withActive(mark, active);
  const text = label === true ? mark.label : label ? label(shown) : null;
  return (
    <div className="chart-cell" style={cellStyle(mark) as CSSProperties} data-key={mark.key} data-cold={mark.cold || undefined} data-active={active || undefined}>
      {cell ? cell(shown) : <div className={ify("chart-cell-fill", cellClass?.(shown))}>{text === null || text === undefined ? null : <span className="chart-fit">{text}</span>}</div>}
    </div>
  );
});

export default function ChartCells<T = any>({ data, x, y, itemKey, name, color, quiet, transition, className, value, range, middle, label, cell, cellClass }: ChartCellsProps<T>) {
  const sheet = useChartLayer({ kind: "cells", mark: "cell", data, x, y, itemKey, name, color, quiet, value, low: range?.[0], high: range?.[1], middle });
  const { hover } = useMarkState(sheet);
  const { id, layer } = sheet;
  return (
    <ChartSheetBox sheet={sheet} transition={transition} className={className}>
      {layer?.marks.map((mark) => <Cell key={mark.key} mark={mark as CellMark} active={isActive(id, mark, hover)} label={label} cell={cell} cellClass={cellClass} />)}
    </ChartSheetBox>
  );
}

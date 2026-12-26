"use client";

import type { ReactNode } from "react";
import type { ChartValue } from "../_internal/chart";
import { activeOf, type ChartActive } from "../_internal/chart_frame";
import { ChartSheetBox, useChartLayer, useSignal } from "../_internal/chart_context";
import { ify } from "../utils";

export type ChartSpace<T = any> = {
  x: (value: ChartValue) => number;
  y: (value: ChartValue) => number;
  width: number;
  height: number;
  active: ChartActive<T> | null;
};

const noMarks = () => ({ marks: [] });

export default function ChartLayer<T = any>({ className, children }: { className?: string; children: (space: ChartSpace<T>) => ReactNode }) {
  const sheet = useChartLayer({ kind: "custom", mark: "", quiet: true, build: noMarks });
  const size = useSignal(sheet.frame.size);
  const hover = useSignal(sheet.frame.hover);
  const { view } = sheet;
  return <ChartSheetBox sheet={sheet} className={ify("chart-custom", className)}>{view ? children({ x: view.x.at, y: view.y.at, ...size, active: activeOf(view, hover) }) : null}</ChartSheetBox>;
}

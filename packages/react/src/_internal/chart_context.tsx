"use client";

import type { ReactNode, RefObject } from "react";
import { createContext, useContext, useEffect, useId, useLayoutEffect, useRef, useSyncExternalStore, type CSSProperties } from "react";
import type { ChartField, ChartLayerSpec, ChartLayerView, ChartSpan, ChartColor, ChartView, PlacedMark } from "./chart";
import type { ChartFrame, ChartHovered, Signal } from "./chart_frame";
import { discStyle, layerStyle } from "./chart_style";
import type { ChartTransition } from "../presets.client";
import { ify } from "../utils";

export type ChartLayerProps<T> = {
  data?: readonly T[];
  x?: ChartSpan<T>;
  y?: ChartSpan<T>;
  itemKey?: (row: T, index: number) => string | number;
  name?: string;
  color?: ChartColor<T>;
  quiet?: boolean;
  transition?: ChartTransition;
  className?: string;
};
export type ChartValueField<T> = ChartField<T, number>;
export type ChartSheet = {
  id: string;
  frame: ChartFrame;
  ref: RefObject<HTMLDivElement>;
  view: ChartView | null;
  layer: ChartLayerView | undefined;
};

export const ChartContext = createContext<{ frame: ChartFrame; ready: boolean; transition: ChartTransition } | null>(null);
export const useBeforePaint = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function useSignal<T>(signal: Signal<T>): T {
  return useSyncExternalStore(signal.subscribe, signal.get, signal.get);
}

export function useChart(): ChartFrame {
  const chart = useContext(ChartContext);
  if (!chart) throw new Error("Chart parts must be rendered inside a Chart.");
  return chart.frame;
}

export function useChartLayer(spec: ChartLayerSpec): ChartSheet {
  const frame = useChart();
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const view = useSignal(frame.view);
  useBeforePaint(() => frame.place(id, spec, ref.current));
  useBeforePaint(() => () => frame.remove(id), [frame, id]);
  return { id, frame, ref, view, layer: view?.layers.get(id) };
}

export function awayFrom(focus: string | null, name: string): true | undefined {
  return (focus !== null && focus !== name) || undefined;
}

export function withActive<M extends PlacedMark>(mark: M, active: boolean): M {
  return active ? { ...mark, active } : mark;
}

export type MarkState = { hover: ChartHovered | null; focus: string | null };

export function useMarkState({ frame }: ChartSheet): MarkState {
  return { hover: useSignal(frame.hover), focus: useSignal(frame.focus) };
}

export function ChartSheetBox({ sheet, transition, className, shared, children }: { sheet: ChartSheet; transition?: ChartTransition; className?: string; shared?: boolean; children?: ReactNode }) {
  const chart = useContext(ChartContext);
  const { ref, view, layer } = sheet;
  const disc = layer?.disc;
  return (
    <div
      ref={ref}
      className={ify("chart-layer", transition ?? chart?.transition, className)}
      style={view ? (layerStyle(view, disc) as CSSProperties) : undefined}
      data-hidden={layer?.hidden || undefined}
      data-many={layer && layer.marks.length > 200 ? (disc ? "disc" : layer.spec.kind) : undefined}
      data-clip={(view?.clip && !disc) || undefined}
      data-shared={(shared && view?.shared) || undefined}
    >
      {disc ? <div className="chart-disc" style={discStyle(disc) as CSSProperties}>{children}</div> : children}
    </div>
  );
}

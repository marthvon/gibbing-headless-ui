import { getContext, onDestroy, onMount, setContext } from "svelte";
import type { ChartLayerSpec, PlacedMark } from "./chart";
import type { ChartFrame } from "./chart_frame";

const KEY = Symbol("chart");
let layers = 0;

export function provideChart(frame: ChartFrame) {
  setContext(KEY, frame);
}

export function useChart(): ChartFrame {
  const frame = getContext<ChartFrame | undefined>(KEY);
  if (!frame) throw new Error("Chart parts must be rendered inside a Chart.");
  return frame;
}

export function chartLayer(frame: ChartFrame, element: () => Element | undefined): { id: string; place: (spec: ChartLayerSpec) => void } {
  const id = `chart-layer-${++layers}`;
  let latest: ChartLayerSpec | undefined;
  let mounted = false;
  const place = (spec: ChartLayerSpec) => {
    latest = spec;
    if (mounted) frame.place(id, spec, element() ?? null);
  };
  onMount(() => {
    mounted = true;
    if (latest) place(latest);
  });
  onDestroy(() => frame.remove(id));
  return { id, place };
}

export function awayFrom(focus: string | null, name: string): true | undefined {
  return (focus !== null && focus !== name) || undefined;
}

export function withActive<M extends PlacedMark>(mark: M, active: boolean): M {
  return active ? { ...mark, active } : mark;
}

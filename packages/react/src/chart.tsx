"use client";

import type { CSSProperties, ReactNode } from "react";
import { useMemo, useRef, useState } from "react";
import type { ChartDomain, ChartFormat, ChartPolar, ChartScale, ChartSpan, ChartStacking, ChartTrack, ChartValue } from "./_internal/chart";
import { ChartFrame, defaultMessages, stepRoom, type ChartActive, type ChartMessages } from "./_internal/chart_frame";
import { ChartContext, useBeforePaint, useSignal } from "./_internal/chart_context";
import { cursorLines, discStyle } from "./_internal/chart_style";
import { ChartCursor, ChartHover, ChartPalette, ChartTransition } from "./presets.client";
import { ify, type Content } from "./utils";

export type { ChartColor, ChartDomain, ChartField, ChartFormat, ChartMark, ChartPair, ChartPolar, ChartScale, ChartSpan, ChartStacking, ChartTrack, ChartValue } from "./_internal/chart";
export type { ChartActive, ChartMessages } from "./_internal/chart_frame";

export type ChartProps<T> = {
  label: string;
  data?: readonly T[];
  x?: ChartSpan<T>;
  y?: ChartSpan<T>;
  itemKey?: (row: T, index: number) => string | number;
  xDomain?: ChartDomain;
  yDomain?: ChartDomain;
  xScale?: ChartScale;
  yScale?: ChartScale;
  xFormat?: ChartFormat;
  yFormat?: ChartFormat;
  locale?: string;
  padding?: number;
  stacking?: ChartStacking;
  polar?: boolean | ChartPolar;
  tracking?: ChartTrack;
  minStep?: number;
  hidden?: readonly string[];
  active?: ChartValue | null;
  transition?: ChartTransition;
  hover?: ChartHover;
  palette?: ChartPalette;
  cursor?: ChartCursor;
  messages?: Partial<ChartMessages>;
  empty?: Content;
  className?: string;
  children?: ReactNode;
  onHover?: (active: ChartActive<T> | null) => void;
  onSelect?: (active: ChartActive<T>) => void;
  onHide?: (hidden: string[], name: string, hide: boolean) => void;
};

const NONE: readonly string[] = [];

function Cursor({ frame, preset }: { frame: ChartFrame; preset: ChartCursor | undefined }) {
  const hover = useSignal(frame.hover);
  const view = useSignal(frame.view);
  if (!view || !hover) return null;
  const kind = preset ?? (hover.layer === null && [...view.layers.values()].some((layer) => layer.spec.kind === "line") ? ChartCursor.LINE : ChartCursor.NONE);
  if (kind === ChartCursor.NONE) return null;
  const lines = cursorLines(view, hover, kind === ChartCursor.CROSS).map(({ along, wide, style }) => (
    <div key={along} className={ify("chart-cursor", kind === ChartCursor.BAND && !wide ? ChartCursor.LINE : kind)} data-along={along} style={style as CSSProperties} />
  ));
  return <div className="chart-layer">{view.disc ? <div className="chart-disc" style={discStyle(view.disc) as CSSProperties}>{lines}</div> : lines}</div>;
}

export default function Chart<T>({
  label, data, x, y, itemKey, xDomain, yDomain, xScale, yScale, xFormat, yFormat, locale, padding, stacking, polar, tracking, minStep, hidden, active,
  transition = ChartTransition.RISE, hover = ChartHover.DIM, palette = ChartPalette.INK, cursor, messages, empty, className, children, onHover, onSelect, onHide
}: ChartProps<T>) {
  const root = useRef<HTMLDivElement>(null);
  const surface = useRef<HTMLDivElement>(null);
  const [frame] = useState(() => new ChartFrame());
  const [ready, setReady] = useState(false);
  const [ownHidden, setOwnHidden] = useState(NONE);
  const view = useSignal(frame.view);
  const context = useMemo(() => ({ frame, ready, transition }), [frame, ready, transition]);
  const least = stepRoom(view, minStep);
  const words = { ...defaultMessages, ...messages };

  useBeforePaint(() => {
    frame.messages = words;
    frame.onhover = onHover;
    frame.onselect = onSelect;
    frame.onhide = (next, name, hide) => {
      if (hidden === undefined) setOwnHidden(next);
      onHide?.(next, name, hide);
    };
    frame.configure({ data, x, y, itemKey, xDomain, yDomain, xScale, yScale, xFormat, yFormat, locale, padding, stacking, polar, track: tracking, hidden: hidden ?? ownHidden });
    frame.pin(active);
  });
  useBeforePaint(() => {
    frame.start(root.current!, surface.current!);
    frame.flush();
    setReady(true);
    return () => frame.stop();
  }, [frame]);
  useBeforePaint(frame.settle, [frame, view]);

  return (
    <div ref={root} className={ify("chart", palette, hover, className)} data-tall={least?.side === "y" || undefined} data-still={transition === ChartTransition.NONE || undefined}>
      <div className="chart-scroller" data-scroll={!!least || undefined}>
        <div
          className="chart-frame"
          style={least ? ({ [least.side === "x" ? "--chart-plot-width" : "--chart-plot-height"]: least.room } as CSSProperties) : undefined}
          onPointerDown={(event) => frame.pointerdown(event.nativeEvent)}
          onPointerMove={(event) => frame.pointermove(event.nativeEvent)}
          onPointerUp={(event) => frame.pointerup(event.nativeEvent)}
          onPointerCancel={frame.pointercancel}
          onPointerLeave={(event) => frame.pointerleave(event.nativeEvent)}
          onClick={frame.click}
          onFocus={frame.focusin}
          onBlur={frame.focusout}
          onKeyDown={(event) => frame.keydown(event.nativeEvent)}
        >
          <div ref={surface} className="chart-surface" role={view?.track === "none" ? "img" : "slider"} tabIndex={view?.track === "none" ? undefined : 0} aria-label={label} aria-roledescription={words.chart} />
          {view?.empty && empty ? (typeof empty === "string" ? <p className="chart-empty">{empty}</p> : empty()) : null}
          <Cursor frame={frame} preset={cursor} />
          <ChartContext.Provider value={context}>{children}</ChartContext.Provider>
        </div>
      </div>
    </div>
  );
}

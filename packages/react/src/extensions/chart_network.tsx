"use client";

import type { CSSProperties, PointerEvent, ReactNode } from "react";
import { useEffect, useState } from "react";
import type { ChartField, ChartMark } from "../_internal/chart";
import { ChartSheetBox, awayFrom, useChart, useChartLayer, useMarkState, useSignal, withActive, type ChartLayerProps, type ChartSheet, type ChartValueField } from "../_internal/chart_context";
import { isActive } from "../_internal/chart_frame";
import { NetworkMotion, lineEnds, stripStyle, type ChartLink } from "../_internal/chart_network";
import { dotStyle } from "../_internal/chart_style";
import { ify } from "../utils";

export type { ChartLink } from "../_internal/chart_network";

export type ChartNetworkProps<T, L> = Omit<ChartLayerProps<T>, "y" | "itemKey"> & {
  links: readonly L[];
  source?: ChartField<L>;
  target?: ChartField<L>;
  weight?: ChartValueField<L>;
  colorBy?: ChartField<T>;
  value?: ChartValueField<T>;
  sizes?: readonly [number, number];
  still?: boolean;
  flow?: boolean;
  label?: boolean | ((node: ChartMark<T>) => ReactNode);
  node?: (node: ChartMark<T>) => ReactNode;
  nodeClass?: (node: ChartMark<T>) => string | undefined;
  linkClass?: (link: ChartLink<L>) => string | undefined;
};

export default function ChartNetwork<T = any, L = any>({
  data, x, name, color, quiet, transition, className, links, source, target, weight, colorBy, value, sizes, still, flow, label, node, nodeClass, linkClass
}: ChartNetworkProps<T, L>) {
  const frame = useChart();
  const [motion] = useState(() => new NetworkMotion(frame, () => sheet.ref.current));
  const [dragged, setDragged] = useState<string>();
  const sheet: ChartSheet = useChartLayer({ kind: "custom", mark: "dots", data, x, name, color, quiet, build: motion.build, links, source, target, weight, colorBy, value, low: sizes?.[0], high: sizes?.[1], labelled: !!label });
  const { hover, focus } = useMarkState(sheet);
  const { id, ref, layer } = sheet;
  const { width, height } = useSignal(frame.size);
  useEffect(() => () => motion.stop(), [motion]);

  const edges = layer ? motion.links(hover, id) : [];
  const near = new Set(edges.filter((link) => link.active).flatMap((link) => [link.from.key, link.to.key]));

  const lookOf = (link: ChartLink<L>) => ({
    className: ify("chart-link", linkClass?.(link)),
    style: { "--chart-link-size": `${link.width}px` } as CSSProperties,
    "data-active": link.active || undefined,
    "data-away": awayFrom(focus, link.from.name) && awayFrom(focus, link.to.name)
  });

  function drag(event: PointerEvent<HTMLElement>, key: string) {
    const plot = ref.current!.getBoundingClientRect();
    motion.hold(key, (event.clientX - plot.left) / plot.width, (event.clientY - plot.top) / plot.height);
  }

  return (
    <ChartSheetBox sheet={sheet} transition={transition} className={className}>
      {flow ? (
        <div className="chart-links chart-flow" style={{ "--chart-aspect": width / height } as CSSProperties} aria-hidden="true">
          {edges.map((link) => (
            <div key={link.key} className="chart-strip" style={stripStyle(link) as CSSProperties}>
              <svg {...lookOf(link)}><line x2="100%" y1="50%" y2="50%" /></svg>
            </div>
          ))}
        </div>
      ) : (
        <svg className="chart-svg chart-links" aria-hidden="true">
          {edges.map((link) => <line key={link.key} {...lookOf(link)} {...lineEnds(link)} />)}
        </svg>
      )}
      {layer?.marks.map((mark) => {
        const active = isActive(id, mark, hover);
        const shown = withActive(mark, active);
        const text = label === true ? mark.key : label ? label(shown) : null;
        return (
          <div
            key={mark.key}
            className="chart-dot chart-node"
            style={dotStyle(mark, null) as CSSProperties}
            data-key={mark.key}
            data-still={still || undefined}
            data-dragging={dragged === mark.key || undefined}
            data-active={active || undefined}
            data-near={near.has(mark.key) || undefined}
            data-away={awayFrom(focus, mark.series)}
            onPointerDown={still ? undefined : (event) => {
              if (event.button) return;
              event.currentTarget.setPointerCapture(event.pointerId);
              setDragged(mark.key);
            }}
            onPointerMove={dragged === mark.key ? (event) => drag(event, mark.key) : undefined}
            onLostPointerCapture={still ? undefined : () => {
              motion.release(mark.key);
              setDragged(undefined);
            }}
          >
            {node ? node(shown) : <div className={ify("chart-dot-fill", nodeClass?.(shown))} />}
            {text === null || text === undefined ? null : <span className="chart-node-label">{text}</span>}
          </div>
        );
      })}
    </ChartSheetBox>
  );
}

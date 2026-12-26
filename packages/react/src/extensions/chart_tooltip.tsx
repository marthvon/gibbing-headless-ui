"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef } from "react";
import type { ChartActive } from "../_internal/chart_frame";
import { useChart, useSignal } from "../_internal/chart_context";
import { ChartPopup } from "../_internal/chart_tooltip";
import { ChartTooltipPreset } from "../presets.client";
import { ify } from "../utils";

export type ChartTooltipProps<T> = {
  preset?: ChartTooltipPreset;
  className?: string;
  cardClass?: string;
  children?: ReactNode | ((active: ChartActive<T>) => ReactNode);
};

function defaultCard({ heading, marks }: ChartActive, named: boolean) {
  return (
    <>
      {heading ? <p className="chart-tooltip-heading">{heading}</p> : null}
      <ul className="chart-tooltip-rows">
        {marks.map((mark, index) => (
          <li key={index} className="chart-tooltip-row">
            <span className="chart-tooltip-key" style={{ "--chart-color": mark.color } as CSSProperties} />
            <span className="chart-tooltip-value">{mark.label}</span>
            {mark.name && mark.name !== heading && (named || !heading) ? <span className="chart-tooltip-name">{mark.name}</span> : null}
          </li>
        ))}
      </ul>
    </>
  );
}

export default function ChartTooltip<T = any>({ preset, className, cardClass, children }: ChartTooltipProps<T>) {
  const frame = useChart();
  const node = useRef<HTMLDivElement>(null);
  const popup = useRef<ChartPopup>();
  const active = useSignal(frame.shown);
  useSignal(frame.hover);
  const view = useSignal(frame.view);

  useEffect(() => {
    const made = (popup.current = new ChartPopup(node.current!, frame));
    return () => made.stop();
  }, [frame]);
  useEffect(() => {
    const side = preset === ChartTooltipPreset.TOP ? "top" : preset === ChartTooltipPreset.SIDE ? "side" : preset === ChartTooltipPreset.FOLLOW ? "follow" : undefined;
    popup.current!.show(side);
    return side === "follow" ? frame.pointer.subscribe(() => popup.current!.show(side)) : undefined;
  });

  return (
    <div ref={node} {...{ popover: "manual" }} aria-hidden="true" className={ify("chart-tooltip", preset, className)}>
      {active ? <div className={ify("chart-tooltip-card", cardClass)}>{typeof children === "function" ? children(active) : (children ?? defaultCard(active, active.marks.length > 1 || (view?.series.length ?? 0) > 1))}</div> : null}
    </div>
  );
}

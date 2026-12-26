"use client";

import type { CSSProperties } from "react";
import type { ChartPair, ChartValue } from "../_internal/chart";
import { ChartSheetBox, useChartLayer } from "../_internal/chart_context";
import { discBox } from "../_internal/chart_shape";
import { rulePath, ruleStyle } from "../_internal/chart_style";
import { ify, type Content } from "../utils";

export type ChartRuleProps = {
  x?: ChartValue | ChartPair;
  y?: ChartValue | ChartPair;
  label?: Content;
  labelAt?: "start" | "end";
  className?: string;
};

export default function ChartRule({ x, y, label, labelAt = "end", className }: ChartRuleProps) {
  const sheet = useChartLayer({ kind: "rule", mark: "rule", x, y });
  const { view, layer } = sheet;
  const along = x === undefined ? "y" : "x";
  const value = x ?? y;
  if (view && layer?.disc) {
    const path = value === undefined ? "" : rulePath(view, along, value);
    return (
      <ChartSheetBox sheet={sheet}>
        <svg className="chart-svg" viewBox={discBox(layer.disc)} preserveAspectRatio="none" aria-hidden="true"><path className={ify("chart-rule-ring", className)} d={path} /></svg>
      </ChartSheetBox>
    );
  }
  const rule = view && value !== undefined ? ruleStyle(view, along, value) : null;
  return (
    <ChartSheetBox sheet={sheet}>
      {rule ? (
        <div className={ify("chart-rule", className)} style={rule.style as CSSProperties} data-along={along} data-band={rule.band || undefined} data-late={rule.late || undefined}>
          {label ? typeof label === "string" ? <span className="chart-rule-label" data-at={labelAt}>{label}</span> : label() : null}
        </div>
      ) : null}
    </ChartSheetBox>
  );
}

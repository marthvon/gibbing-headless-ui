<script lang="ts">
  import type { ChartPair, ChartValue } from "../_internal/chart";
  import { chartLayer, useChart } from "../_internal/chart_context";
  import { discBox } from "../_internal/chart_shape";
  import { cssText, rulePath, ruleStyle } from "../_internal/chart_style";
  import ChartSheet from "../_private/ChartSheet.svelte";
  import { ify, type Content } from "../utils";

  export let x: ChartValue | ChartPair | undefined = undefined;
  export let y: ChartValue | ChartPair | undefined = undefined;
  export let label: Content | undefined = undefined;
  export let labelAt: "start" | "end" = "end";
  export let className: string | undefined = undefined;

  const frame = useChart();
  const { view } = frame;
  let element: HTMLDivElement;
  const { id, place } = chartLayer(frame, () => element);

  $: place({ kind: "rule", mark: "rule", x, y });
  $: layer = $view?.layers.get(id);
  $: along = (x === undefined ? "y" : "x") as "x" | "y";
  $: value = x ?? y;
  $: rule = $view && value !== undefined && !layer?.disc ? ruleStyle($view, along, value) : null;
</script>

<ChartSheet view={$view} {layer} bind:element>
  {#if $view && layer?.disc}
    <svg class="chart-svg" viewBox={discBox(layer.disc)} preserveAspectRatio="none" aria-hidden="true"><path class={ify("chart-rule-ring", className)} d={value === undefined ? "" : rulePath($view, along, value)} /></svg>
  {:else if rule}
    <div class={ify("chart-rule", className)} style={cssText(rule.style)} data-along={along} data-band={rule.band || undefined} data-late={rule.late || undefined}>
      {#if typeof label === "string"}<span class="chart-rule-label" data-at={labelAt}>{label}</span>{:else}{@render label?.()}{/if}
    </div>
  {/if}
</ChartSheet>

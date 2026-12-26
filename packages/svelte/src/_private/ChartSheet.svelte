<script lang="ts">
  import type { Snippet } from "svelte";
  import type { ChartLayerView, ChartView } from "../_internal/chart";
  import { useChart } from "../_internal/chart_context";
  import { cssText, discStyle, layerStyle } from "../_internal/chart_style";
  import type { ChartTransition } from "../presets.client";
  import { ify } from "../utils";

  export let view: ChartView | null;
  export let layer: ChartLayerView | undefined;
  export let element: HTMLDivElement | undefined = undefined;
  export let shared = false;
  export let transition: ChartTransition | undefined = undefined;
  export let className: string | undefined = undefined;
  export let children: Snippet | undefined = undefined;

  const { entrance } = useChart();

  $: disc = layer?.disc ?? null;
</script>

<div
  bind:this={element}
  class={ify("chart-layer", transition ?? $entrance, className)}
  style={view ? cssText(layerStyle(view, disc)) : undefined}
  data-hidden={layer?.hidden || undefined}
  data-many={layer && layer.marks.length > 200 ? (disc ? "disc" : layer.spec.kind) : undefined}
  data-clip={(view?.clip && !disc) || undefined}
  data-shared={(shared && view?.shared) || undefined}
>
  {#if disc}
    <div class="chart-disc" style={cssText(discStyle(disc))}>{@render children?.()}</div>
  {:else}
    {@render children?.()}
  {/if}
</div>

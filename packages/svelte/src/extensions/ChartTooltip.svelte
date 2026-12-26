<script lang="ts" generics="T = any">
  import { onMount, tick, type Snippet } from "svelte";
  import { useChart } from "../_internal/chart_context";
  import type { ChartActive } from "../_internal/chart_frame";
  import { ChartPopup } from "../_internal/chart_tooltip";
  import { ChartTooltipPreset } from "../presets.client";
  import { ify } from "../utils";

  export let preset: ChartTooltipPreset | undefined = undefined;
  export let className: string | undefined = undefined;
  export let cardClass: string | undefined = undefined;
  export let children: Snippet<[ChartActive<T>]> | undefined = undefined;

  const frame = useChart();
  const { view, hover, shown, pointer } = frame;
  let node: HTMLDivElement;
  let popup: ChartPopup | undefined;

  $: side = (preset === ChartTooltipPreset.TOP ? "top" : preset === ChartTooltipPreset.SIDE ? "side" : preset === ChartTooltipPreset.FOLLOW ? "follow" : undefined) as "top" | "side" | "follow" | undefined;
  $: follow(side, $hover, $shown, $view, side === "follow" ? $pointer : null);

  onMount(() => {
    popup = new ChartPopup(node, frame);
    return () => popup?.stop();
  });

  async function follow(at: typeof side, ..._changed: unknown[]) {
    await tick();
    popup?.show(at);
  }
</script>

<div bind:this={node} popover="manual" aria-hidden="true" class={ify("chart-tooltip", preset, className)}>
  {#if $shown}
    {@const { heading, marks } = $shown}
    {@const named = marks.length > 1 || ($view?.series.length ?? 0) > 1 || !heading}
    <div class={ify("chart-tooltip-card", cardClass)}>
      {#if children}{@render children($shown)}{:else}
        {#if heading}<p class="chart-tooltip-heading">{heading}</p>{/if}
        <ul class="chart-tooltip-rows">
          {#each marks as mark}
            <li class="chart-tooltip-row">
              <span class="chart-tooltip-key" style="--chart-color:{mark.color}"></span>
              <span class="chart-tooltip-value">{mark.label}</span>
              {#if mark.name && mark.name !== heading && named}<span class="chart-tooltip-name">{mark.name}</span>{/if}
            </li>
          {/each}
        </ul>
      {/if}
    </div>
  {/if}
</div>

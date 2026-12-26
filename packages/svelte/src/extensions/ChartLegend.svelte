<script lang="ts" module>
  export type { ChartSeries } from "../_internal/chart";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { ChartSeries } from "../_internal/chart";
  import { awayFrom, useChart } from "../_internal/chart_context";
  import { cssText, rampStyle } from "../_internal/chart_style";
  import { ChartLegendPreset } from "../presets.client";
  import { ify } from "../utils";

  export let preset: ChartLegendPreset = ChartLegendPreset.TOP;
  export let toggle: boolean = false;
  export let item: Snippet<[ChartSeries]> | undefined = undefined;
  export let className: string | undefined = undefined;
  export let itemClass: ((series: ChartSeries) => string | undefined) | undefined = undefined;

  const frame = useChart();
  const { view, focus } = frame;
  const leave = () => focus.set(null);
  const over = (entry: ChartSeries) => focus.set(entry.hidden ? null : entry.name);
</script>

{#if $view && ($view.series.length || $view.ramp)}
  {@const { series, ramp } = $view}
  <ul class={ify("chart-legend", preset, className)} onpointerleave={leave}>
    {#snippet content(entry: ChartSeries)}
      {#if item}{@render item(entry)}{:else}
        <span class="chart-legend-key" data-mark={entry.mark} style="--chart-color:{entry.color}" aria-hidden="true"></span>
        <span class="chart-legend-name">{entry.name}</span>
      {/if}
    {/snippet}
    {#each series as entry (entry.name)}
      <li>
        {#if toggle}
          <button type="button" class={ify("chart-legend-item", itemClass?.(entry))} data-away={awayFrom($focus, entry.name)} aria-pressed={!entry.hidden} aria-label={frame.messages.toggle(entry.name)} onpointerenter={() => over(entry)} onfocus={() => over(entry)} onblur={leave} onclick={() => frame.toggle(entry.name)}>{@render content(entry)}</button>
        {:else}
          <!-- svelte-ignore a11y_no_static_element_interactions -->
          <span class={ify("chart-legend-item", itemClass?.(entry))} data-away={awayFrom($focus, entry.name)} onpointerenter={() => over(entry)}>{@render content(entry)}</span>
        {/if}
      </li>
    {/each}
    {#if ramp}
      <li class="chart-ramp">
        <span>{ramp.low}</span>
        <span class="chart-ramp-bar" style={cssText(rampStyle(ramp))} aria-hidden="true"></span>
        <span>{ramp.high}</span>
      </li>
    {/if}
  </ul>
{/if}

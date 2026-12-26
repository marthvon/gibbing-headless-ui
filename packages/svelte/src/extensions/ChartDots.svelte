<script lang="ts" generics="T = any">
  import type { Snippet } from "svelte";
  import type { ChartColor, ChartField, ChartMark, ChartSpan } from "../_internal/chart";
  import { awayFrom, chartLayer, useChart, withActive } from "../_internal/chart_context";
  import { isActive } from "../_internal/chart_frame";
  import { cssText, dotStyle } from "../_internal/chart_style";
  import ChartSheet from "../_private/ChartSheet.svelte";
  import type { ChartTransition } from "../presets.client";
  import { ify } from "../utils";

  export let data: readonly T[] | undefined = undefined;
  export let x: ChartSpan<T> | undefined = undefined;
  export let y: ChartSpan<T> | undefined = undefined;
  export let itemKey: ((row: T, index: number) => string | number) | undefined = undefined;
  export let name: string | undefined = undefined;
  export let color: ChartColor<T> | undefined = undefined;
  export let quiet: boolean = false;
  export let value: ChartField<T, number> | undefined = undefined;
  export let colorBy: ChartField<T> | undefined = undefined;
  export let sizes: readonly [number, number] | undefined = undefined;
  export let stack: boolean | string = false;
  export let label: boolean | Snippet<[ChartMark<T>]> = false;
  export let dot: Snippet<[ChartMark<T>]> | undefined = undefined;
  export let dotClass: ((dot: ChartMark<T>) => string | undefined) | undefined = undefined;
  export let transition: ChartTransition | undefined = undefined;
  export let className: string | undefined = undefined;

  const frame = useChart();
  const { view, hover, focus } = frame;
  let element: HTMLDivElement;
  const { id, place } = chartLayer(frame, () => element);

  $: place({ kind: "dots", mark: "dots", data, x, y, itemKey, name, color, quiet, value, colorBy, stack, low: sizes?.[0], high: sizes?.[1], labelled: !!label });
  $: layer = $view?.layers.get(id);
</script>

<ChartSheet view={$view} {layer} {transition} bind:element {className}>
  {#each layer?.marks ?? [] as mark (mark.key)}
    {@const active = isActive(id, mark, $hover)}
    {@const shown = withActive(mark, active)}
    <div class="chart-dot" style={cssText(dotStyle(mark, layer?.disc ?? null))} data-active={active || undefined} data-away={awayFrom($focus, mark.series)}>
      {#if dot}{@render dot(shown)}{:else}<div class={ify("chart-dot-fill", dotClass?.(shown))} data-sized={mark.reach > 0 || undefined}></div>{/if}
      {#if label}<span class="chart-dot-label">{#if label === true}{mark.label}{:else}{@render label(shown)}{/if}</span>{/if}
    </div>
  {/each}
</ChartSheet>

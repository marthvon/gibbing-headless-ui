<script lang="ts" module>
  export type ChartCell<T = any> = ChartMark<T> & { heat: number; cold: boolean };
</script>

<script lang="ts" generics="T = any">
  import type { Snippet } from "svelte";
  import type { CellMark, ChartColor, ChartField, ChartMark, ChartSpan } from "../_internal/chart";
  import { chartLayer, useChart, withActive } from "../_internal/chart_context";
  import { isActive } from "../_internal/chart_frame";
  import { cellStyle, cssText } from "../_internal/chart_style";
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
  export let value: ChartField<T, number>;
  export let range: readonly [number | undefined, number | undefined] | undefined = undefined;
  export let middle: number | undefined = undefined;
  export let label: boolean | Snippet<[ChartCell<T>]> = false;
  export let cell: Snippet<[ChartCell<T>]> | undefined = undefined;
  export let cellClass: ((cell: ChartCell<T>) => string | undefined) | undefined = undefined;
  export let transition: ChartTransition | undefined = undefined;
  export let className: string | undefined = undefined;

  const frame = useChart();
  const { view, hover } = frame;
  let element: HTMLDivElement;
  const { id, place } = chartLayer(frame, () => element);

  $: place({ kind: "cells", mark: "cell", data, x, y, itemKey, name, color, quiet, value, low: range?.[0], high: range?.[1], middle });
  $: layer = $view?.layers.get(id);
  $: marks = (layer?.marks ?? []) as readonly CellMark[];
</script>

<ChartSheet view={$view} {layer} {transition} bind:element {className}>
  {#each marks as mark (mark.key)}
    {@const active = isActive(id, mark, $hover)}
    {@const shown = withActive(mark, active)}
    <div class="chart-cell" style={cssText(cellStyle(mark))} data-key={mark.key} data-cold={mark.cold || undefined} data-active={active || undefined}>
      {#if cell}{@render cell(shown)}{:else}<div class={ify("chart-cell-fill", cellClass?.(shown))}>{#if label}<span class="chart-fit">{#if label === true}{mark.label}{:else}{@render label(shown)}{/if}</span>{/if}</div>{/if}
    </div>
  {/each}
</ChartSheet>

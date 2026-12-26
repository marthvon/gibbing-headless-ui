<script lang="ts" generics="T = any">
  import type { Snippet } from "svelte";
  import type { CellMark, ChartColor, ChartField, ChartMark, ChartSpan } from "../_internal/chart";
  import { awayFrom, chartLayer, useChart, withActive } from "../_internal/chart_context";
  import { isActive } from "../_internal/chart_frame";
  import { cellStyle, cssText } from "../_internal/chart_style";
  import { buildTreemap } from "../_internal/chart_treemap";
  import ChartSheet from "../_private/ChartSheet.svelte";
  import type { ChartTransition } from "../presets.client";
  import { ify } from "../utils";

  export let data: readonly T[] | undefined = undefined;
  export let x: ChartSpan<T> | undefined = undefined;
  export let y: ChartSpan<T> | undefined = undefined;
  export let name: string | undefined = undefined;
  export let color: ChartColor<T> | undefined = undefined;
  export let quiet: boolean = false;
  export let colorBy: ChartField<T> | undefined = undefined;
  export let label: boolean | Snippet<[ChartMark<T>]> = false;
  export let tile: Snippet<[ChartMark<T>]> | undefined = undefined;
  export let tileClass: ((tile: ChartMark<T>) => string | undefined) | undefined = undefined;
  export let transition: ChartTransition | undefined = undefined;
  export let className: string | undefined = undefined;

  const frame = useChart();
  const { view, hover, focus, size } = frame;
  let element: HTMLDivElement;
  const { id, place } = chartLayer(frame, () => element);

  $: ratio = $size.height ? Math.round(($size.width / $size.height) * 4) / 4 || 0.25 : undefined;
  $: place({ kind: "custom", mark: "cell", data, x, y, name, color, quiet, colorBy, build: buildTreemap, ratio });
  $: layer = $view?.layers.get(id);
  $: marks = (layer?.marks ?? []) as readonly CellMark[];
</script>

<ChartSheet view={$view} {layer} {transition} bind:element className={ify("chart-treemap", className)}>
  {#each marks as mark (mark.key)}
    {@const active = isActive(id, mark, $hover)}
    {@const shown = withActive(mark, active)}
    <div class="chart-tile" style={cssText(cellStyle(mark))} data-active={active || undefined} data-away={awayFrom($focus, mark.series)}>
      {#if tile}{@render tile(shown)}{:else}<div class={ify("chart-tile-fill", tileClass?.(shown))}>{#if label === true}<span class="chart-tile-label">{mark.heading}</span>{:else if label}{@render label(shown)}{/if}</div>{/if}
    </div>
  {/each}
</ChartSheet>

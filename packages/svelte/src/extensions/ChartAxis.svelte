<script lang="ts" module>
  export type ChartTick = { value: ChartValue; label: string; index: number };
</script>

<script lang="ts">
  import { tick as rendered, type Snippet } from "svelte";
  import type { ChartFormat, ChartValue } from "../_internal/chart";
  import { chartLayer, useChart } from "../_internal/chart_context";
  import { fitTicks, tickValues, type ChartRoom } from "../_internal/chart_frame";
  import { slotKey } from "../_internal/chart_scale";
  import { discBox } from "../_internal/chart_shape";
  import { cssText, discStyle, roundTicks } from "../_internal/chart_style";
  import { ChartSide } from "../presets.client";
  import { ify, type Content } from "../utils";

  export let side: ChartSide = ChartSide.LEFT;
  export let ticks: number | readonly ChartValue[] | undefined = undefined;
  export let format: ChartFormat | undefined = undefined;
  export let grid: boolean | undefined = undefined;
  export let line: boolean | undefined = undefined;
  export let inside: boolean = false;
  export let title: Content | undefined = undefined;
  export let tick: Snippet<[ChartTick]> | undefined = undefined;
  export let className: string | undefined = undefined;
  export let gridClass: string | undefined = undefined;
  export let tickClass: ((tick: ChartTick) => string | undefined) | undefined = undefined;

  const frame = useChart();
  const { view, size } = frame;
  let element: HTMLDivElement;
  let fitted = "";
  const layer = chartLayer(frame, () => element);

  $: along = (side === ChartSide.LEFT || side === ChartSide.RIGHT ? "y" : "x") as "x" | "y";
  $: across = (along === "x" ? "y" : "x") as "x" | "y";
  $: place(along, element);
  $: axis = $view?.[along];
  $: disc = $view?.disc;
  $: values = axis && !$view!.empty ? tickValues(axis, ticks, along, $size) : [];
  $: labels = axis ? (format ? values.map(format) : axis.labels(values)) : [];
  $: entries = values.map((value, index) => ({ key: slotKey(value), at: axis!.at(value), tick: { value, label: labels[index], index } }));
  $: rounds = $view && axis && disc ? roundTicks($view, axis, along, values, labels) : [];
  $: ruled = grid ?? (along !== $view?.shared && $view?.ruled !== false);
  $: based = line ?? (along === $view?.shared && $view.based);

  $: fit(entries, $size, along);

  function place(side: "x" | "y", _element: HTMLElement | undefined) {
    layer.place({ kind: "axis", mark: "", side });
  }

  async function fit(shown: typeof entries, room: ChartRoom, side: "x" | "y") {
    await rendered();
    if (!element || disc) return;
    const wanted = `${room.width} ${room.height} ${shown.map(({ at, tick: { label } }) => `${label}@${at}`).join("|")}`;
    if (wanted === fitted) return;
    fitted = wanted;
    fitTicks(element, shown.map(({ at }) => at), side);
  }
</script>

{#if disc}
  <div bind:this={element} class={ify("chart-grid", gridClass)}>
    <div class="chart-disc" style={cssText(discStyle(disc))}>
      {#if grid ?? true}
        <svg class="chart-svg" viewBox={discBox(disc)} preserveAspectRatio="none" aria-hidden="true">
          {#each rounds as { key, path } (key)}
            {#if path}<path class="chart-ring" d={path} />{/if}
          {/each}
        </svg>
      {/if}
      {#each rounds as { key, style, value, label }, index (key)}
        <span class={ify("chart-tick-round", tickClass?.({ value, label, index }), className)} data-along={along} style={cssText(style)}>{#if tick}{@render tick({ value, label, index })}{:else}{label}{/if}</span>
      {/each}
    </div>
  </div>
{:else}
  <div class={ify("chart-grid", gridClass)} aria-hidden="true">
    {#if ruled}
      {#each entries as { key, at } (key)}
        <div class="chart-grid-line" data-along={along} style="--chart-at:{at}"></div>
      {/each}
    {/if}
    {#if $view && based}<div class="chart-grid-line" data-along={across} data-strong="" style="--chart-at:{$view[across].base}"></div>{/if}
  </div>
  <div bind:this={element} class={ify("chart-axis", side, className)} data-inside={inside || undefined} aria-hidden="true">
    {#if typeof title === "string"}<span class="chart-axis-title">{title}</span>{:else}{@render title?.()}{/if}
    {#each entries as { key, at, tick: entry } (key)}
      <span class={ify("chart-tick", tickClass?.(entry))} data-tick="" style="--chart-at:{at}">{#if tick}{@render tick(entry)}{:else}{entry.label}{/if}</span>
    {/each}
  </div>
{/if}

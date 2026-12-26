<script lang="ts" generics="T = any">
  import { onDestroy, tick, type Snippet } from "svelte";
  import type { ChartColor, ChartMark, ChartSpan } from "../_internal/chart";
  import { awayFrom, chartLayer, useChart } from "../_internal/chart_context";
  import { isActive, type ArcMark } from "../_internal/chart_frame";
  import { buildPie } from "../_internal/chart_pie";
  import { ArcTween, discBox, drawArc, type ArcShape, type ChartArc } from "../_internal/chart_shape";
  import { cssText, discStyle, sliceSpot, sliceStyle } from "../_internal/chart_style";
  import ChartSheet from "../_private/ChartSheet.svelte";
  import type { ChartTransition } from "../presets.client";

  export let data: readonly T[] | undefined = undefined;
  export let x: ChartSpan<T> | undefined = undefined;
  export let y: ChartSpan<T> | undefined = undefined;
  export let color: ChartColor<T> | undefined = undefined;
  export let quiet: boolean = false;
  export let inner: number = 0;
  export let outer: number | undefined = undefined;
  export let start: number | undefined = undefined;
  export let end: number | undefined = undefined;
  export let gap: number = 0.015;
  export let corner: number = 0;
  export let total: number | undefined = undefined;
  export let track: boolean = false;
  export let label: boolean | Snippet<[ChartMark<T>]> = false;
  export let labelAt: "outside" | "inside" = "inside";
  export let slice: Snippet<[ChartMark<T>]> | undefined = undefined;
  export let sliceClass: ((slice: ChartMark<T>) => string | undefined) | undefined = undefined;
  export let center: Snippet<[ChartMark<T> | null]> | undefined = undefined;
  export let transition: ChartTransition | undefined = undefined;
  export let className: string | undefined = undefined;

  const frame = useChart();
  const { view, hover, focus } = frame;
  const tween = new ArcTween();
  const { arcs } = tween;
  let element: HTMLDivElement;
  const { id, place } = chartLayer(frame, () => element);
  onDestroy(() => tween.stop());

  $: place({ kind: "custom", mark: "slice", data, x, y, color, quiet, build: buildPie, inner, outer: outer ?? (label && labelAt === "outside" ? 0.8 : 1), start, end, total });
  $: layer = $view?.layers.get(id);
  $: disc = layer?.disc;
  $: marks = (layer?.marks ?? []) as readonly ArcMark[];
  $: wedge = (arc: ChartArc) => drawArc(arc, marks.length > 1 ? gap : 0, corner);
  $: spot = (arc: ChartArc) => sliceSpot(arc, disc!, labelAt === "inside");
  $: arcOf = (mark: ArcMark) => $arcs.get(mark.key) ?? mark.arc;
  $: if (layer) sweep(marks, wedge, spot, !!slice);
  $: chosen = marks.find((mark) => isActive(id, mark, $hover));

  function seed(arc: ChartArc, before: ChartArc | undefined): ChartArc {
    const at = before?.end ?? arc.start;
    return { ...arc, start: at, end: at };
  }

  async function sweep(next: readonly ArcMark[], path: ArcShape["path"], label: ArcShape["label"], live: boolean) {
    await tick();
    if (element) tween.to(new Map(next.map(({ key, arc }) => [key, arc])), element, frame.glide, { seed, path, label, live });
  }
</script>

<ChartSheet view={$view} {layer} {transition} bind:element {className}>
  {#if disc}
    <svg class="chart-svg chart-svg-sweep" viewBox={discBox(disc)} preserveAspectRatio="none" aria-hidden="true">
      {#if track}<path class="chart-track" d={drawArc({ start: disc.start, end: disc.end, inner: disc.inner, outer: disc.outer }, 0, corner)} />{/if}
      {#each marks as mark (mark.key)}
        {@const shown = { ...mark, active: mark === chosen, path: wedge(arcOf(mark)) }}
        <g class="chart-slice" style={cssText(sliceStyle(mark))} data-key={mark.key} data-active={shown.active || undefined} data-away={awayFrom($focus, mark.series)}>
          {#if slice}{@render slice(shown)}{:else}<path d={shown.path} class={sliceClass?.(shown)} />{/if}
        </g>
      {/each}
    </svg>
    {#if label}
      {#each marks as mark (mark.key)}
        <span class="chart-pie-label" data-key={mark.key} data-at={labelAt} style={cssText({ ...sliceStyle(mark), ...spot(arcOf(mark)) })} data-away={awayFrom($focus, mark.series)}>{#if label === true}{mark.label}{:else}{@render label({ ...mark, active: mark === chosen })}{/if}</span>
      {/each}
    {/if}
    {#if center}<div class="chart-pie-center" style={cssText(discStyle(disc))}>{@render center(chosen ? { ...chosen, active: true } : null)}</div>{/if}
  {/if}
</ChartSheet>

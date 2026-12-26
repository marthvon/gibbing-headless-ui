<script lang="ts" generics="T = any">
  import { onDestroy, tick, type Snippet } from "svelte";
  import type { BarMark, ChartColor, ChartField, ChartMark, ChartSpan } from "../_internal/chart";
  import { awayFrom, chartLayer, useChart, withActive } from "../_internal/chart_context";
  import { isActive } from "../_internal/chart_frame";
  import { ArcTween, discBox, drawArc, type ArcMap, type ArcShape, type ChartArc } from "../_internal/chart_shape";
  import { barArc, barStyle, cssText } from "../_internal/chart_style";
  import ChartSheet from "../_private/ChartSheet.svelte";
  import { ChartBarPreset, type ChartTransition } from "../presets.client";
  import { ify } from "../utils";

  export let data: readonly T[] | undefined = undefined;
  export let x: ChartSpan<T> | undefined = undefined;
  export let y: ChartSpan<T> | undefined = undefined;
  export let itemKey: ((row: T, index: number) => string | number) | undefined = undefined;
  export let name: string | undefined = undefined;
  export let color: ChartColor<T> | undefined = undefined;
  export let quiet: boolean = false;
  export let stack: boolean | string = false;
  export let overlay: boolean = false;
  export let colorBy: ChartField<T> | undefined = undefined;
  export let size: number = 1;
  export let track: boolean = false;
  export let preset: ChartBarPreset = ChartBarPreset.ROUND;
  export let label: boolean | Snippet<[ChartMark<T>]> = false;
  export let labelAt: "end" | "inside" | "middle" | undefined = undefined;
  export let bar: Snippet<[ChartMark<T>]> | undefined = undefined;
  export let barClass: ((bar: ChartMark<T>) => string | undefined) | undefined = undefined;
  export let transition: ChartTransition | undefined = undefined;
  export let className: string | undefined = undefined;

  const frame = useChart();
  const { view, hover, focus } = frame;
  const tween = new ArcTween();
  const { arcs } = tween;
  let element: HTMLDivElement;
  const { id, place } = chartLayer(frame, () => element);
  onDestroy(() => tween.stop());

  $: at = labelAt ?? (stack ? "middle" : "end");
  $: place({ kind: "bars", mark: "bar", data, x, y, itemKey, name, color, quiet, stack, overlay, colorBy, labelled: !!label && at === "end" });
  $: layer = $view?.layers.get(id);
  $: disc = layer?.disc ?? null;
  $: marks = (layer?.marks ?? []) as readonly BarMark[];
  $: up = $view?.shared !== "y";
  $: corner = preset === ChartBarPreset.PILL ? 1 : preset === ChartBarPreset.ROUND ? 0.02 : 0;
  $: rounds = new Map(disc ? marks.map((mark) => [mark.key, barArc(mark, disc, $view!.shared, size)]) : []);
  $: path = (arc: ChartArc) => drawArc(arc, up ? 0.01 : 0, corner);
  $: seed = (arc: ChartArc) => (up ? { ...arc, outer: arc.inner } : { ...arc, end: arc.start });
  $: if (disc) sweep(rounds, { seed, path, live: !!bar });

  async function sweep(next: ArcMap, shape: ArcShape) {
    await tick();
    if (element) tween.to(next, element, frame.glide, shape);
  }
</script>

<ChartSheet view={$view} {layer} {transition} bind:element className={disc ? className : ify(up ? "chart-bars-up" : "chart-bars-across", preset, className)}>
  {#if disc}
    <svg class="chart-svg chart-svg-sweep" viewBox={discBox(disc)} preserveAspectRatio="none" aria-hidden="true">
      {#if track}
        {#each marks as mark (mark.key)}<path class="chart-track" d={path(barArc(mark, disc, $view!.shared, size, true))} />{/each}
      {/if}
      {#each marks as mark (mark.key)}
        {@const shown = { ...mark, path: path($arcs.get(mark.key) ?? rounds.get(mark.key)!), active: isActive(id, mark, $hover) }}
        <g class="chart-slice" style={cssText(barStyle(mark, size))} data-key={mark.key} data-active={shown.active || undefined} data-away={awayFrom($focus, mark.series)}>
          {#if bar}{@render bar(shown)}{:else}<path d={shown.path} class={barClass?.(shown)} />{/if}
        </g>
      {/each}
    </svg>
  {:else}
    {#if track}
      {#each marks as mark (mark.key)}
        <div class="chart-bar chart-bar-track" style={cssText(barStyle({ ...mark, from: mark.base, to: up ? 0 : 1 }, size))} data-side={mark.side} aria-hidden="true"><div class="chart-bar-fill"></div></div>
      {/each}
    {/if}
    {#each marks as mark (mark.key)}
      {@const active = isActive(id, mark, $hover)}
      {@const shown = withActive(mark, active)}
      <div
        class="chart-bar"
        style={cssText(barStyle(mark, size))}
        data-key={mark.key}
        data-side={mark.side}
        data-spanned={mark.spanned || undefined}
        data-joined={mark.joined || undefined}
        data-solid={(!bar && mark.from === mark.base) || undefined}
        data-active={active || undefined}
        data-away={awayFrom($focus, mark.series)}
      >
        {#if bar}{@render bar(shown)}{:else}<div class={ify("chart-bar-fill", barClass?.(shown))}></div>{/if}
        {#if label}
          <span class="chart-bar-label" data-at={at}>
            {#if at === "end"}{#if label === true}{mark.label}{:else}{@render label(shown)}{/if}{:else}<span class="chart-fit">{#if label === true}{mark.label}{:else}{@render label(shown)}{/if}</span>{/if}
          </span>
        {/if}
      </div>
    {/each}
  {/if}
</ChartSheet>

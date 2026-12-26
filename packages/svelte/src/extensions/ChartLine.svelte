<script lang="ts" module>
  export type { ChartCurve } from "../_internal/chart_shape";
  export type ChartPath<T = any> = { path: string; area: string; name: string; color: string; marks: readonly ChartMark<T>[] };
</script>

<script lang="ts" generics="T = any">
  import { onDestroy, tick, type Snippet } from "svelte";
  import type { ChartColor, ChartMark, ChartSpan, LineMark } from "../_internal/chart";
  import { awayFrom, chartLayer, useChart, withActive } from "../_internal/chart_context";
  import { isActive } from "../_internal/chart_frame";
  import { PLOT_BOX, PathTween, discBox, drawPath, type ChartCurve, type PathPoints, type PathShape } from "../_internal/chart_shape";
  import { cssText, dotStyle } from "../_internal/chart_style";
  import ChartSheet from "../_private/ChartSheet.svelte";
  import type { ChartArea, ChartTransition } from "../presets.client";
  import { ify } from "../utils";

  export let data: readonly T[] | undefined = undefined;
  export let x: ChartSpan<T> | undefined = undefined;
  export let y: ChartSpan<T> | undefined = undefined;
  export let itemKey: ((row: T, index: number) => string | number) | undefined = undefined;
  export let name: string | undefined = undefined;
  export let color: ChartColor<T> | undefined = undefined;
  export let quiet: boolean = false;
  export let curve: ChartCurve = "linear";
  export let area: ChartArea | undefined = undefined;
  export let stack: boolean | string = false;
  export let connectNulls: boolean = false;
  export let dots: "hover" | "always" | "none" = "hover";
  export let label: boolean | Snippet<[ChartMark<T>]> = false;
  export let line: Snippet<[ChartPath<T>]> | undefined = undefined;
  export let dot: Snippet<[ChartMark<T>]> | undefined = undefined;
  export let lineClass: string | undefined = undefined;
  export let areaClass: string | undefined = undefined;
  export let dotClass: ((point: ChartMark<T>) => string | undefined) | undefined = undefined;
  export let transition: ChartTransition | undefined = undefined;
  export let className: string | undefined = undefined;

  const frame = useChart();
  const { view, hover, focus } = frame;
  const tween = new PathTween();
  const { points } = tween;
  let element: HTMLDivElement;
  const { id, place } = chartLayer(frame, () => element);
  onDestroy(() => tween.stop());

  $: place({ kind: "line", mark: area ? "area" : "line", data, x, y, itemKey, name, color, quiet, stack, filled: !!area, connect: connectNulls, labelled: !!label });
  $: layer = $view?.layers.get(id);
  $: disc = layer?.disc ?? null;
  $: shape = { curve, shared: $view?.shared ?? null, disc, live: !!line };
  $: path = drawPath(line ? $points : (layer?.line ?? []), curve, shape.shared, disc);
  $: if (layer) morph(layer.line, shape);
  $: marks = (layer?.marks ?? []) as readonly LineMark[];
  $: box = disc ? discBox(disc) : PLOT_BOX;
  $: tone = `--chart-color:${layer?.color}`;

  async function morph(next: PathPoints, drawn: PathShape) {
    await tick();
    if (element) tween.to(next, element, frame.glide, drawn);
  }
</script>

<ChartSheet view={$view} {layer} {transition} shared bind:element className={ify("chart-line-layer", area, className)}>
  {#if layer}
    {#if area && !line}
      <svg class={ify("chart-svg chart-svg-area", disc && "chart-svg-sweep")} style={tone} viewBox={box} preserveAspectRatio="none" aria-hidden="true" data-away={awayFrom($focus, layer.name)}>
        <path class={ify("chart-area", areaClass)} d={path.area} />
      </svg>
    {/if}
    <svg class={ify("chart-svg chart-svg-line", disc && "chart-svg-sweep")} style={tone} viewBox={box} preserveAspectRatio="none" aria-hidden="true" data-away={awayFrom($focus, layer.name)}>
      {#if line}{@render line({ path: path.line, area: path.area, name: layer.name, color: layer.color, marks })}{:else}<path class={ify("chart-line", lineClass)} d={path.line} />{/if}
    </svg>
    {#each marks as mark (mark.key)}
      {@const active = isActive(id, mark, $hover)}
      {@const dotted = dots === "always" || mark.lone || (dots === "hover" && active)}
      {#if dotted || label}
        {@const shown = withActive(mark, active)}
        <div class="chart-dot" style={cssText(dotStyle(mark, disc))} data-key={mark.key} data-active={active || undefined} data-transient={dots !== "always" || undefined} data-away={awayFrom($focus, mark.series)}>
          {#if dotted}{#if dot}{@render dot(shown)}{:else}<div class={ify("chart-dot-fill", dotClass?.(shown))}></div>{/if}{/if}
          {#if label}<span class="chart-dot-label">{#if label === true}{mark.label}{:else}{@render label(shown)}{/if}</span>{/if}
        </div>
      {/if}
    {/each}
  {/if}
</ChartSheet>

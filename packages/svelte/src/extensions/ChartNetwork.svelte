<script lang="ts" module>
  export type { ChartLink } from "../_internal/chart_network";
</script>

<script lang="ts" generics="T = any, L = any">
  import { onDestroy, type Snippet } from "svelte";
  import type { ChartColor, ChartField, ChartMark, ChartSpan } from "../_internal/chart";
  import { awayFrom, chartLayer, useChart, withActive } from "../_internal/chart_context";
  import { isActive } from "../_internal/chart_frame";
  import { NetworkMotion, lineEnds, stripStyle, type ChartLink } from "../_internal/chart_network";
  import { cssText, dotStyle } from "../_internal/chart_style";
  import ChartSheet from "../_private/ChartSheet.svelte";
  import type { ChartTransition } from "../presets.client";
  import { ify } from "../utils";

  export let data: readonly T[] | undefined = undefined;
  export let x: ChartSpan<T> | undefined = undefined;
  export let name: string | undefined = undefined;
  export let color: ChartColor<T> | undefined = undefined;
  export let quiet: boolean = false;
  export let links: readonly L[];
  export let source: ChartField<L> | undefined = undefined;
  export let target: ChartField<L> | undefined = undefined;
  export let weight: ChartField<L, number> | undefined = undefined;
  export let colorBy: ChartField<T> | undefined = undefined;
  export let value: ChartField<T, number> | undefined = undefined;
  export let sizes: readonly [number, number] | undefined = undefined;
  export let still: boolean = false;
  export let flow: boolean = false;
  export let label: boolean | Snippet<[ChartMark<T>]> = false;
  export let node: Snippet<[ChartMark<T>]> | undefined = undefined;
  export let nodeClass: ((node: ChartMark<T>) => string | undefined) | undefined = undefined;
  export let linkClass: ((link: ChartLink<L>) => string | undefined) | undefined = undefined;
  export let transition: ChartTransition | undefined = undefined;
  export let className: string | undefined = undefined;

  const frame = useChart();
  const { view, hover, focus, size } = frame;
  let element: HTMLDivElement;
  const motion = new NetworkMotion(frame, () => element);
  let dragged: string | undefined;
  const { id, place } = chartLayer(frame, () => element);
  onDestroy(() => motion.stop());

  $: place({ kind: "custom", mark: "dots", data, x, name, color, quiet, build: motion.build, links, source, target, weight, colorBy, value, low: sizes?.[0], high: sizes?.[1], labelled: !!label });
  $: layer = $view?.layers.get(id);
  $: edges = layer ? motion.links($hover, id) : [];
  $: near = new Set(edges.filter((link) => link.active).flatMap((link) => [link.from.key, link.to.key]));

  function grab(event: PointerEvent, key: string) {
    if (still || event.button) return;
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    dragged = key;
  }

  function drag(event: PointerEvent, key: string) {
    if (dragged !== key) return;
    const plot = element.getBoundingClientRect();
    motion.hold(key, (event.clientX - plot.left) / plot.width, (event.clientY - plot.top) / plot.height);
  }

  function drop(key: string) {
    motion.release(key);
    dragged = undefined;
  }
</script>

<ChartSheet view={$view} {layer} {transition} bind:element {className}>
  {#if flow}
    <div class="chart-links chart-flow" style="--chart-aspect:{$size.width / $size.height}" aria-hidden="true">
      {#each edges as link (link.key)}
        <div class="chart-strip" style={cssText(stripStyle(link))}>
          <svg class={ify("chart-link", linkClass?.(link))} style="--chart-link-size:{link.width}px" data-active={link.active || undefined} data-away={awayFrom($focus, link.from.name) && awayFrom($focus, link.to.name)}><line x2="100%" y1="50%" y2="50%" /></svg>
        </div>
      {/each}
    </div>
  {:else}
    <svg class="chart-svg chart-links" aria-hidden="true">
      {#each edges as link (link.key)}
        <line {...lineEnds(link)} class={ify("chart-link", linkClass?.(link))} style="--chart-link-size:{link.width}px" data-active={link.active || undefined} data-away={awayFrom($focus, link.from.name) && awayFrom($focus, link.to.name)} />
      {/each}
    </svg>
  {/if}
  {#each layer?.marks ?? [] as mark (mark.key)}
    {@const active = isActive(id, mark, $hover)}
    {@const shown = withActive(mark, active)}
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div
      class="chart-dot chart-node"
      style={cssText(dotStyle(mark, null))}
      data-key={mark.key}
      data-still={still || undefined}
      data-dragging={dragged === mark.key || undefined}
      data-active={active || undefined}
      data-near={near.has(mark.key) || undefined}
      data-away={awayFrom($focus, mark.series)}
      onpointerdown={(event) => grab(event, mark.key)}
      onpointermove={(event) => drag(event, mark.key)}
      onlostpointercapture={() => drop(mark.key)}
    >
      {#if node}{@render node(shown)}{:else}<div class={ify("chart-dot-fill", nodeClass?.(shown))}></div>{/if}
      {#if label}<span class="chart-node-label">{#if label === true}{mark.key}{:else}{@render label(shown)}{/if}</span>{/if}
    </div>
  {/each}
</ChartSheet>

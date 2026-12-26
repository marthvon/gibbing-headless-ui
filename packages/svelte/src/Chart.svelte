<script lang="ts" module>
  export type { ChartColor, ChartDomain, ChartField, ChartFormat, ChartMark, ChartPair, ChartPolar, ChartScale, ChartSpan, ChartStacking, ChartTrack, ChartValue } from "./_internal/chart";
  export type { ChartActive, ChartMessages } from "./_internal/chart_frame";
</script>

<script lang="ts" generics="T">
  import { onMount, tick, type Snippet } from "svelte";
  import type { ChartDomain, ChartFormat, ChartPolar, ChartScale, ChartSpan, ChartStacking, ChartTrack, ChartValue, ChartView } from "./_internal/chart";
  import { provideChart } from "./_internal/chart_context";
  import { ChartFrame, defaultMessages, stepRoom, type ChartActive, type ChartHovered, type ChartMessages } from "./_internal/chart_frame";
  import { cssText, cursorLines, discStyle } from "./_internal/chart_style";
  import { ChartCursor, ChartHover, ChartPalette, ChartTransition } from "./presets.client";
  import { ify, type Content } from "./utils";

  export let label: string;
  export let data: readonly T[] | undefined = undefined;
  export let x: ChartSpan<T> | undefined = undefined;
  export let y: ChartSpan<T> | undefined = undefined;
  export let itemKey: ((row: T, index: number) => string | number) | undefined = undefined;
  export let xDomain: ChartDomain | undefined = undefined;
  export let yDomain: ChartDomain | undefined = undefined;
  export let xScale: ChartScale | undefined = undefined;
  export let yScale: ChartScale | undefined = undefined;
  export let xFormat: ChartFormat | undefined = undefined;
  export let yFormat: ChartFormat | undefined = undefined;
  export let locale: string | undefined = undefined;
  export let padding: number | undefined = undefined;
  export let stacking: ChartStacking | undefined = undefined;
  export let polar: boolean | ChartPolar | undefined = undefined;
  export let tracking: ChartTrack | undefined = undefined;
  export let minStep: number | undefined = undefined;
  export let hidden: readonly string[] = [];
  export let active: ChartValue | null | undefined = undefined;
  export let transition: ChartTransition = ChartTransition.RISE;
  export let hover: ChartHover = ChartHover.DIM;
  export let palette: ChartPalette = ChartPalette.INK;
  export let cursor: ChartCursor | undefined = undefined;
  export let messages: Partial<ChartMessages> | undefined = undefined;
  export let empty: Content | undefined = undefined;
  export let className: string | undefined = undefined;
  export let children: Snippet | undefined = undefined;
  export let onhover: ((active: ChartActive<T> | null) => void) | undefined = undefined;
  export let onselect: ((active: ChartActive<T>) => void) | undefined = undefined;
  export let onhide: ((hidden: string[], name: string, hide: boolean) => void) | undefined = undefined;

  const frame = new ChartFrame();
  const { view, hover: hovered } = frame;
  let root: HTMLDivElement;
  let surface: HTMLDivElement;
  provideChart(frame);

  $: words = { ...defaultMessages, ...messages };
  $: frame.messages = words;
  $: frame.onhover = onhover;
  $: frame.onselect = onselect;
  $: frame.onhide = (next, name, hide) => {
    hidden = next;
    onhide?.(next, name, hide);
  };
  $: frame.configure({ data, x, y, itemKey, xDomain, yDomain, xScale, yScale, xFormat, yFormat, locale, padding, stacking, polar, track: tracking, hidden });
  $: frame.pin(active);
  $: frame.entrance.set(transition);
  $: settle($view);
  $: least = stepRoom($view, minStep);
  $: still = $view?.track === "none";
  $: lines = $view && $hovered ? cursorOf($view, $hovered, cursor) : null;

  async function settle(_shown: ChartView | null) {
    await tick();
    await tick();
    frame.settle();
  }

  function cursorOf(shown: ChartView, at: ChartHovered, preset: ChartCursor | undefined) {
    const kind = preset ?? (at.layer === null && [...shown.layers.values()].some((layer) => layer.spec.kind === "line") ? ChartCursor.LINE : ChartCursor.NONE);
    return kind === ChartCursor.NONE ? null : { kind, disc: shown.disc, marks: cursorLines(shown, at, kind === ChartCursor.CROSS) };
  }

  onMount(() => {
    frame.start(root, surface);
    frame.flush();
    return () => frame.stop();
  });
</script>

<div bind:this={root} class={ify("chart", palette, hover, className)} data-tall={least?.side === "y" || undefined} data-still={transition === ChartTransition.NONE || undefined}>
  {#snippet marks(entry: NonNullable<typeof lines>)}
    {#each entry.marks as { along, wide, style } (along)}
      <div class={ify("chart-cursor", entry.kind === ChartCursor.BAND && !wide ? ChartCursor.LINE : entry.kind)} data-along={along} style={cssText(style)}></div>
    {/each}
  {/snippet}
  <div class="chart-scroller" data-scroll={!!least || undefined}>
    <!-- svelte-ignore a11y_no_static_element_interactions, a11y_click_events_have_key_events -->
    <div
      class="chart-frame"
      style={least ? `${least.side === "x" ? "--chart-plot-width" : "--chart-plot-height"}:${least.room}` : undefined}
      onpointerdown={frame.pointerdown}
      onpointermove={frame.pointermove}
      onpointerup={frame.pointerup}
      onpointercancel={frame.pointercancel}
      onpointerleave={frame.pointerleave}
      onclick={frame.click}
      onfocusin={frame.focusin}
      onfocusout={frame.focusout}
      onkeydown={frame.keydown}
    >
      <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_role_has_required_aria_props -->
      <div bind:this={surface} class="chart-surface" role={still ? "img" : "slider"} tabindex={still ? undefined : 0} aria-label={label} aria-roledescription={words.chart}></div>
      {#if $view?.empty && empty}
        {#if typeof empty === "string"}<p class="chart-empty">{empty}</p>{:else}{@render empty()}{/if}
      {/if}
      {#if lines}
        <div class="chart-layer">
          {#if lines.disc}<div class="chart-disc" style={cssText(discStyle(lines.disc))}>{@render marks(lines)}</div>{:else}{@render marks(lines)}{/if}
        </div>
      {/if}
      {@render children?.()}
    </div>
  </div>
</div>

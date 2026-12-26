<script lang="ts" module>
  export type { SignatureImage, SignaturePoint, SignatureStroke } from "./_internal/signature";
  export type SignatureControls = { undo: () => void; clear: () => void; empty: boolean };
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import { SignatureDrawing, signaturePath, type SignatureStroke } from "./_internal/signature";
  import { ify, type Content } from "./utils";

  export let label: string;
  export let strokes: readonly SignatureStroke[] = [];
  export let width: number = 600;
  export let height: number = 200;
  export let penWidth: number = 2.5;
  export let readonly: boolean = false;
  export let className: string | undefined = undefined;
  export let placeholder: Content | undefined = undefined;
  export let controls: Snippet<[SignatureControls]> | undefined = undefined;
  export let onchange: ((strokes: SignatureStroke[]) => void) | undefined = undefined;

  let surface: SVGSVGElement;
  let live: SVGPathElement;
  let drawing = false;
  const pen = new SignatureDrawing(() => surface ?? null, () => live ?? null, () => [width, height], (stroke) => update([...strokes, stroke]), (active) => (drawing = active));

  $: tools = { undo, clear, empty: !strokes.length } satisfies SignatureControls;

  function update(next: SignatureStroke[]) {
    strokes = next;
    onchange?.(next);
  }

  function undo() {
    if (strokes.length) update(strokes.slice(0, -1));
  }

  function clear() {
    if (strokes.length) update([]);
  }
</script>

<div class={ify("signature-pad", className)}>
  <div class="signature-pad-frame">
    <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
    <svg bind:this={surface} class="signature-pad-surface" viewBox="0 0 {width} {height}" role="img" aria-label={label}
      style:aspect-ratio="{width} / {height}" data-readonly={readonly ? "" : undefined}
      onpointerdown={(event) => readonly || pen.down(event)} onpointermove={(event) => pen.move(event)}
      onpointerup={(event) => pen.up(event)} onpointercancel={(event) => pen.up(event)}>
      <g fill="none" stroke="currentColor" stroke-width={penWidth} stroke-linecap="round" stroke-linejoin="round">
        {#each strokes as stroke, index (index)}<path d={signaturePath(stroke)} />{/each}
        <path bind:this={live} d="" />
      </g>
    </svg>
    {#if placeholder && !strokes.length && !drawing}
      <span class="signature-pad-placeholder">{#if typeof placeholder === "function"}{@render placeholder()}{:else}{placeholder}{/if}</span>
    {/if}
  </div>
  {#if controls}{@render controls(tools)}{/if}
</div>

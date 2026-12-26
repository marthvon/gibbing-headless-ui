<script lang="ts" module>
  export type ColorInput = {
    label: string;
    value: string;
    maxLength: number;
    autocomplete: "off";
    spellcheck: false;
    oninput: (event: Event & { currentTarget: HTMLInputElement }) => void;
    onblur: (event: FocusEvent) => void;
  };
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import Slider from "./Slider.svelte";
  import { BLACK, follow, hsvaToRgba, padKey, padPoint, padText as describePad, rgbaToHex, sameColor, type Hsva } from "./_internal/color";
  import { ify, twId } from "./utils";

  export let label: string;
  export let value: string = "#000000";
  export let alpha: boolean = false;
  export let swatches: readonly string[] | undefined = undefined;
  export let name: string | undefined = undefined;
  export let formId: string | undefined = undefined;
  export let className: string | undefined = undefined;
  export let padLabel: string = "Saturation and brightness";
  export let hueLabel: string = "Hue";
  export let alphaLabel: string = "Opacity";
  export let fieldLabel: string = "Hex";
  export let padText: (saturation: number, brightness: number) => string = describePad;
  export let field: Snippet<[ColorInput]> | undefined = undefined;
  export let onchange: ((value: string) => void) | undefined = undefined;

  const id = formId ?? twId("color-picker", label);
  const degrees = (n: number) => `${Math.round(n)}°`;
  const percent = (n: number) => `${Math.round(n)}%`;
  let pad: HTMLDivElement;
  let hsva: Hsva = follow(BLACK, value, alpha);
  let draft: string | null = null;

  $: sync(value, alpha);
  $: rgba = hsvaToRgba(hsva);
  $: hex = rgbaToHex(rgba, alpha);
  $: solid = rgbaToHex(rgba, false);
  $: input = { label: fieldLabel, value: draft ?? hex, maxLength: alpha ? 9 : 7, autocomplete: "off", spellcheck: false, oninput: typed, onblur: settle } satisfies ColorInput;

  function sync(text: string, withAlpha: boolean) {
    hsva = follow(hsva, text, withAlpha);
  }

  function change(next: Hsva) {
    hsva = next;
    const text = rgbaToHex(hsvaToRgba(next), alpha);
    if (text === value) return;
    value = text;
    onchange?.(text);
  }

  function pressed(event: PointerEvent) {
    if (event.button !== 0) return;
    event.preventDefault();
    pad.setPointerCapture(event.pointerId);
    pad.querySelector<HTMLElement>("[role=slider]")?.focus();
    change(padPoint(hsva, pad.getBoundingClientRect(), event.clientX, event.clientY));
  }

  function dragged(event: PointerEvent) {
    if (pad.hasPointerCapture(event.pointerId)) change(padPoint(hsva, pad.getBoundingClientRect(), event.clientX, event.clientY));
  }

  function stepped(event: KeyboardEvent) {
    const next = padKey(hsva, event.key, event.shiftKey);
    if (!next) return;
    event.preventDefault();
    change(next);
  }

  function typed(event: Event & { currentTarget: HTMLInputElement }) {
    draft = event.currentTarget.value;
    const next = follow(hsva, draft, alpha);
    if (next !== hsva) change(next);
  }

  function settle() {
    draft = null;
  }
</script>

<div class={ify("color-picker", className)} role="group" aria-label={label}
  style:--color-picker-hue="hsl({hsva.h} 100% 50%)" style:--color-picker-solid={solid} style:--color-picker-color={hex}>
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div bind:this={pad} class="color-picker-pad" onpointerdown={pressed} onpointermove={dragged}>
    <div class="color-picker-pad-thumb" role="slider" tabindex="0" aria-label={padLabel} aria-valuemin={0} aria-valuemax={100}
      aria-valuenow={Math.round(hsva.s * 100)} aria-valuetext={padText(hsva.s, hsva.v)}
      style:left="{hsva.s * 100}%" style:top="{(1 - hsva.v) * 100}%" onkeydown={stepped}></div>
  </div>
  <div class="color-picker-row">
    <span class="color-picker-preview" aria-hidden="true"></span>
    <div class="color-picker-sliders">
      <div class="color-picker-hue">
        <Slider label={hueLabel} formId={id} max={360} value={hsva.h} labelParse={degrees}
          on:input={(event) => change({ ...hsva, h: Number(event.detail.currentTarget.value) })} />
      </div>
      {#if alpha}
        <div class="color-picker-alpha">
          <Slider label={alphaLabel} formId={id} max={100} value={Math.round(hsva.a * 100)} labelParse={percent}
            on:input={(event) => change({ ...hsva, a: Number(event.detail.currentTarget.value) / 100 })} />
        </div>
      {/if}
    </div>
  </div>
  {#if swatches?.length}
    <div class="color-picker-swatches">
      {#each swatches as swatch (swatch)}
        <button type="button" class="color-picker-swatch" style:--color-picker-swatch={swatch} aria-label={swatch}
          aria-pressed={sameColor(swatch, hex, alpha)} onclick={() => change(follow(hsva, swatch, alpha))}></button>
      {/each}
    </div>
  {/if}
  {#if field}{@render field(input)}{/if}
  {#if name}<input type="hidden" {name} value={hex} />{/if}
</div>

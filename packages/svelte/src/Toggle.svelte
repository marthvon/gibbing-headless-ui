<script lang="ts">
  import { createEventDispatcher } from "svelte";
  import { ify, twId } from "./utils";

  export let id: string | undefined = undefined;
  export let formId: string | undefined = undefined;
  export let label: string | undefined = undefined;
  export let name: string | undefined = undefined;
  export let checked: boolean = false;
  export let onchange: ((event: Event & { currentTarget: HTMLInputElement }) => void) | undefined = undefined;
  export let className: string | undefined = undefined;
  export let trackClass: string | undefined = undefined;
  export let thumbClass: string | undefined = undefined;
  export let ref: HTMLInputElement | undefined = undefined;

  const dispatch = createEventDispatcher<{ change: Event & { currentTarget: HTMLInputElement } }>();
  const generated = twId("toggle", label, formId);

  $: inputId = id ?? generated;

  function changed(event: Event & { currentTarget: HTMLInputElement }) {
    event.currentTarget.value = event.currentTarget.checked.toString();
    onchange?.(event);
    dispatch("change", event);
  }
</script>

<div class={ify("layers toggle-base", className)}>
  <input bind:this={ref} bind:checked id={inputId} {name} type="checkbox" role="switch" class="peer sr-only"
    aria-label={label} aria-describedby={$$restProps["aria-describedby"]} on:change={changed} />
  <div class={ify("layer toggle-track", trackClass)}></div>
  <div class="layer toggle-thumb-wrapper"><div class={ify("toggle-thumb", thumbClass)}><slot /></div></div>
  <label for={inputId} class="layer cursor-pointer"></label>
</div>

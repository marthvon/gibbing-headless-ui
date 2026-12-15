<script lang="ts" context="module">
  export type ToggleControl = {
    id: string;
    checked: boolean;
    onchange: (event: Event & { currentTarget: HTMLInputElement }) => void;
  };
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import Toggle from "./Toggle.svelte";
  import { ify, twId, type Content } from "./utils";

  export let id: string | undefined = undefined;
  export let checked: boolean = false;
  export let onchange: ((checked: boolean) => void) | undefined = undefined;
  export let left: Content<[checked: boolean, id: string]> | undefined = undefined;
  export let right: Content<[checked: boolean, id: string]> | undefined = undefined;
  export let className: string | undefined = undefined;
  export let children: Snippet<[ToggleControl]> | undefined = undefined;

  const generated = twId("toggle-field");
  let toggle: ToggleControl;

  $: toggle = { id: id ?? generated, checked, onchange: changed };

  function changed(event: Event & { currentTarget: HTMLInputElement }) {
    checked = event.currentTarget.checked;
    onchange?.(checked);
  }
</script>

{#snippet side(content: Content<[boolean, string]> | undefined, on: boolean, target: string)}
  {#if typeof content === "function"}{@render content(on, target)}{:else if content}<label for={target} class="toggle-field-label">{content}</label>{/if}
{/snippet}

<div class={ify("toggle-field", className)}>
  {@render side(left, checked, toggle.id)}
  {#if children}{@render children(toggle)}{:else}<Toggle {...toggle} />{/if}
  {@render side(right, checked, toggle.id)}
</div>

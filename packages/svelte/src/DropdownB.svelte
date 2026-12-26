<script lang="ts" module>
  export type DropdownBAnchor = { menuId: string; open: boolean; style: string };
</script>

<script lang="ts">
  import { onMount, type Snippet } from "svelte";
  import { DropdownBPreset } from "./presets.client";
  import { anchorScope, placePopover } from "./_internal/popover";
  import { ify, twId } from "./utils";

  export let preset: DropdownBPreset = DropdownBPreset.BOTTOM;
  export let open: boolean = false;
  export let ontoggle: ((open: boolean) => void) | undefined = undefined;
  export let label: string | undefined = undefined;
  export let formId: string | undefined = undefined;
  export let stretch: boolean = false;
  export let className: string | undefined = undefined;
  export let triggerClass: string | undefined = undefined;
  export let menuClass: string | undefined = undefined;
  export let menu: Snippet<[() => void]>;
  export let children: Snippet<[boolean]> | undefined = undefined;
  export let anchor: Snippet<[DropdownBAnchor]> | undefined = undefined;

  const menuId = twId("dropdown-b", label, formId);
  const scope = anchorScope("dropdown-b");
  let root: HTMLDivElement;
  let trigger: HTMLButtonElement | undefined;
  let box: HTMLDivElement;

  $: if (box && box.matches(":popover-open") !== open) open ? box.showPopover() : box.hidePopover();

  function close() {
    box?.hidePopover();
  }

  onMount(() => {
    const toggled = (event: Event) => {
      placePopover(event, trigger ?? root.querySelector<HTMLElement>("[style*='--dropdown-b-anchor']") ?? root.querySelector<HTMLElement>("input, textarea") ?? root, preset.endsWith("-end") ? "end" : "start", stretch);
      const next = (event as ToggleEvent).newState === "open";
      if (next === open) return;
      open = next;
      ontoggle?.(next);
    };
    box.addEventListener("toggle", toggled);
    return () => box.removeEventListener("toggle", toggled);
  });
</script>

<div bind:this={root} class={ify("dropdown-b", anchor && "dropdown-b-anchored", className)}>
  {#if anchor}
    {@render anchor({ menuId, open, style: `anchor-name: ${scope}; --dropdown-b-anchor: ${scope}` })}
  {:else}
    <button bind:this={trigger} type="button" popovertarget={menuId} aria-label={label} aria-haspopup="true" aria-expanded={open}
      class={ify("dropdown-b-trigger", triggerClass)} style="anchor-name: {scope}">
      {@render children?.(open)}
    </button>
  {/if}
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div bind:this={box} id={menuId} popover={anchor ? "manual" : "auto"} class={ify("dropdown-b-menu", preset, stretch && "dropdown-b-stretch", menuClass)}
    style="position-anchor: {scope}" onmousedown={anchor ? (event) => event.preventDefault() : undefined}>
    {@render menu(close)}
  </div>
</div>

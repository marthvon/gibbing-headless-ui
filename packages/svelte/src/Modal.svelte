<script lang="ts">
  import { onDestroy, tick, type Snippet } from "svelte";
  import { ify, twId, zLayer, type Content } from "./utils";
  import { ModalPreset } from "./presets.client";
  import { Presence } from "./_internal/mount";
  import { escapeSwitch, focusDialog, holdFocus, pressSwitch } from "./_internal/switch";

  export let id: string | undefined = undefined;
  export let open: boolean = false;
  export let ontoggle: ((open: boolean) => void) | undefined = undefined;
  export let mount: "always" | "lazy" | "shown" = "always";
  export let preset: ModalPreset = ModalPreset.CENTER;
  export let zIndex: number | undefined = undefined;
  export let label: string | undefined = undefined;
  export let className: string | undefined = undefined;
  export let wrapperClass: string | undefined = undefined;
  export let backdropClass: string | undefined = undefined;
  export let modalClass: string | undefined = undefined;
  export let trigger: Content<[string]> | undefined = undefined;
  export let close: Content<[string]> | undefined = undefined;
  export let children: Snippet<[boolean]> | undefined = undefined;

  const BOX = "box";
  const generated = twId("modal");
  const opener: { current: Element | null } = { current: null };
  let input: HTMLInputElement;
  let layer: HTMLDivElement;
  let box: HTMLDivElement;
  let shown = open;
  let release: (() => void) | undefined;
  let presence = new Presence(() => (presence = presence));

  $: switchId = id ?? generated;
  $: if (box && open !== shown) {
    shown = open;
    input.checked = open;
    focusDialog(open, box, opener);
  }
  $: follow(open);
  $: hold(box, open);
  onDestroy(() => {
    presence.stop();
    release?.();
  });

  function follow(visible: boolean) {
    if (!presence.track(visible ? BOX : null, mount)) return;
    presence = presence;
    tick().then(() => presence.settle(() => layer));
  }

  function hold(node: HTMLDivElement | undefined, visible: boolean) {
    release?.();
    release = node && visible ? holdFocus(node) : undefined;
  }

  function changed() {
    open = input.checked;
    ontoggle?.(open);
  }
</script>

{#snippet defaultTrigger(target: string, text: string)}
  <label for={target} class="modal-trigger">
    <span role="button" tabindex="0" class="modal-handle" onkeydown={(event) => pressSwitch(event, input)}>{text}</span>
  </label>
{/snippet}
{#snippet defaultClose(target: string, text: string)}
  <label for={target} class="modal-close">
    <span role="button" tabindex="0" aria-label="Close" class="modal-handle" onkeydown={(event) => pressSwitch(event, input)}>{text}</span>
  </label>
{/snippet}

<div class={ify("modal", preset, className)} style={zLayer(zIndex)}>
  <input bind:this={input} id={switchId} type="checkbox" checked={open} class="ghost-node peer modal-switch" onchange={changed} />
  {#if typeof trigger === "function"}{@render trigger(switchId)}{:else if trigger !== undefined}{@render defaultTrigger(switchId, trigger)}{/if}
  <div bind:this={layer} class={ify("modal-layer", wrapperClass)}>
    <label for={switchId} aria-hidden="true" class={ify("modal-backdrop", backdropClass)}><div class="h-full w-full"></div></label>
    <div bind:this={box} role="dialog" aria-modal="true" aria-label={label} tabindex="-1" class={ify("modal-box", modalClass)} onkeydown={(event) => escapeSwitch(event, input)}>
      {#if typeof close === "function"}{@render close(switchId)}{:else}{@render defaultClose(switchId, close ?? "✕")}{/if}
      {#if children && presence.mounted(mount, BOX)}{@render children(open)}{/if}
    </div>
  </div>
</div>

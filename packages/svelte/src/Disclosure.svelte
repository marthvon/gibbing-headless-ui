<script lang="ts">
  import { onDestroy, onMount, tick, type Snippet } from "svelte";
  import { ify, twId, type Content } from "./utils";
  import { DisclosurePreset } from "./presets.client";
  import { Presence } from "./_internal/mount";
  import { pressSwitch } from "./_internal/switch";

  export let summary: Content<[string, boolean]>;
  export let id: string | undefined = undefined;
  export let open: boolean = false;
  export let name: string | undefined = undefined;
  export let ontoggle: ((open: boolean) => void) | undefined = undefined;
  export let mount: "always" | "lazy" | "shown" = "always";
  export let preset: DisclosurePreset = DisclosurePreset.BOTTOM;
  export let className: string | undefined = undefined;
  export let mainClass: string | undefined = undefined;
  export let regionClass: string | undefined = undefined;
  export let bodyClass: string | undefined = undefined;
  export let chevron: Content | undefined = undefined;
  export let children: Snippet<[boolean]> | undefined = undefined;

  const BODY = "body";
  const generated = twId("disclosure");
  let input: HTMLInputElement;
  let closer: HTMLInputElement | undefined;
  let region: HTMLDivElement;
  let presence = new Presence(() => (presence = presence));

  $: switchId = id ?? generated;
  $: target = name && open ? `${switchId}-close` : switchId;
  $: [rootClass, regionPreset] = preset.split(" | ");
  $: follow(open);
  onDestroy(() => presence.stop());

  function follow(shown: boolean) {
    if (!presence.track(shown ? BODY : null, mount)) return;
    presence = presence;
    tick().then(() => presence.settle(() => region));
  }

  function changed() {
    if (input.checked === open) return;
    open = input.checked;
    ontoggle?.(open);
  }

  onMount(() => {
    if (!name) return;
    const group = (event: Event) => {
      if (event.target instanceof HTMLInputElement && event.target.name === name) changed();
    };
    document.addEventListener("change", group);
    return () => document.removeEventListener("change", group);
  });
</script>

{#snippet defaultSummary(target: string, text: string, expanded: boolean)}
  <label for={target} class="disclosure-summary">
    <span role="button" tabindex="0" aria-expanded={expanded} aria-controls="{switchId}-body" class="disclosure-handle" onkeydown={(event) => pressSwitch(event, name && open ? closer : input)}>
      {text}
      {#if typeof chevron === "function"}
        {@render chevron()}
      {:else}
        <span aria-hidden="true" class="disclosure-chevron">
          {#if chevron !== undefined}{chevron}{:else}<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4"><path d="m5 8 5 5 5-5" /></svg>{/if}
        </span>
      {/if}
    </span>
  </label>
{/snippet}

<div class={ify("with-navbar disclosure", rootClass, className)}>
  <input bind:this={input} id={switchId} type={name ? "radio" : "checkbox"} {name} checked={open} class="ghost-node peer disclosure-switch" onchange={changed} />
  <div class={ify("main-content disclosure-main", mainClass)}>
    {#if typeof summary === "function"}{@render summary(target, open)}{:else}{@render defaultSummary(target, summary, open)}{/if}
  </div>
  <div bind:this={region} class={ify("disclosure-region", regionPreset, regionClass)}>
    <div id="{switchId}-body" class={ify("disclosure-body", bodyClass)}>
      {#if children && presence.mounted(mount, BODY)}{@render children(open)}{/if}
    </div>
  </div>
  {#if name}<input bind:this={closer} id="{switchId}-close" type="radio" {name} class="ghost-node" />{/if}
</div>

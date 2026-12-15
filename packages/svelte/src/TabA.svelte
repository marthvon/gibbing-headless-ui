<script lang="ts" module>
  export type { Tab, TabHeaderProps } from "./_internal/tabs";
</script>

<script lang="ts">
  import { onDestroy, tick, type Snippet } from "svelte";
  import { ify, twId } from "./utils";
  import { TabPreset } from "./presets.client";
  import { Presence } from "./_internal/mount";
  import { roveTabs, type Tab, type TabHeaderProps } from "./_internal/tabs";
  import TabHeader from "./extensions/TabHeader.svelte";

  export let tabs: readonly Tab[];
  export let active: string | undefined = undefined;
  export let onchange: ((key: string) => void) | undefined = undefined;
  export let mount: "always" | "lazy" | "shown" = "always";
  export let preset: TabPreset = TabPreset.SLIDE_Y;
  export let label: string | undefined = undefined;
  export let vertical: boolean = false;
  export let className: string | undefined = undefined;
  export let listClass: string | undefined = undefined;
  export let tabClass: string | undefined = undefined;
  export let panelsClass: string | undefined = undefined;
  export let panelClass: string | undefined = undefined;
  export let header: Snippet<[TabHeaderProps]> | undefined = undefined;

  const base = twId("tabs");
  let panels: HTMLDivElement[] = [];
  let presence = new Presence(() => (presence = presence));

  $: current = (tabs.find((tab) => tab.key === active) ?? tabs[0])?.key ?? null;
  $: index = tabs.findIndex((tab) => tab.key === current);
  $: follow(current);
  onDestroy(() => presence.stop());

  $: heading = {
    tabs,
    index,
    listClass,
    tabClass,
    list: { role: "tablist", "aria-label": label, "aria-orientation": vertical ? "vertical" : "horizontal", "data-orientation": vertical ? "vertical" : "horizontal", onkeydown: rove },
    item: (tab: Tab, at: number) => ({
      id: `${base}-tab-${at}`,
      role: "tab",
      "aria-controls": `${base}-panel-${at}`,
      "aria-selected": at === index,
      "aria-current": undefined,
      tabindex: at === index ? 0 : -1,
      disabled: tab.disabled,
      "data-key": tab.key,
      onclick: () => select(tab.key)
    })
  } satisfies TabHeaderProps;

  function follow(key: string | null) {
    if (!presence.track(key, mount)) return;
    presence = presence;
    tick().then(() => presence.settle((gone) => panels[tabs.findIndex((tab) => tab.key === gone)]));
  }

  function select(key: string) {
    if (key === current) return;
    active = key;
    onchange?.(key);
  }

  function rove(event: KeyboardEvent) {
    const key = roveTabs(event.key, event.currentTarget as HTMLElement, vertical);
    if (key === undefined) return;
    event.preventDefault();
    select(key);
  }
</script>

<div class={ify("tabs", preset, vertical && "tabs-vertical", className)}>
  {#if header}{@render header(heading)}{:else}<TabHeader {...heading} />{/if}
  <div class={ify("tabs-panels", panelsClass)}>
    {#each tabs as tab, at (tab.key)}
      <div bind:this={panels[at]} role="tabpanel" tabindex="-1" id="{base}-panel-{at}" aria-labelledby="{base}-tab-{at}" data-active={at === index || undefined}
        style:--tab-offset={Math.sign(at - index)} class={ify("tabs-panel", panelClass)}>
        {#if presence.mounted(mount, tab.key)}{@render tab.panel(at === index)}{/if}
      </div>
    {/each}
  </div>
</div>

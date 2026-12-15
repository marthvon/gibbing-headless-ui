<script lang="ts" module>
  import type { Tab } from "./_internal/tabs";

  export type TabGroup = { tabs: readonly Tab[]; active: string | undefined; onchange: (key: string) => void };
</script>

<script lang="ts">
  import { onDestroy, onMount, type Snippet } from "svelte";
  import { observeSize, unobserveSize } from "./_internal/resize";
  import { groupActive, pinnedTabs } from "./_internal/tabs";
  import { ify } from "./utils";

  export let tabs: readonly Tab[];
  export let active: string | undefined = undefined;
  export let onchange: ((key: string) => void) | undefined = undefined;
  export let columnWidth: number = 20;
  export let maxPinned: number = Infinity;
  export let className: string | undefined = undefined;
  export let columnClass: string | undefined = undefined;
  export let group: Snippet<[TabGroup, boolean]>;

  let root: HTMLDivElement;
  let width = 0;

  $: pinned = width ? pinnedTabs(tabs.length, width, columnWidth, maxPinned) : 0;
  $: rest = tabs.slice(pinned);

  function pick(key: string) {
    active = key;
    onchange?.(key);
  }

  onMount(() => observeSize(root, (entry, rem) => (width = entry.contentRect.width / rem)));
  onDestroy(() => root && unobserveSize(root));
</script>

<div bind:this={root} class={ify("split-tabs", className)}>
  {#each tabs.slice(0, pinned) as tab (tab.key)}
    <div class={ify("split-tabs-column", columnClass)} data-pinned>{@render group({ tabs: [tab], active: tab.key, onchange: pick }, true)}</div>
  {/each}
  {#if rest.length}
    <div class={ify("split-tabs-column", columnClass)}>{@render group({ tabs: rest, active: groupActive(rest, active), onchange: pick }, false)}</div>
  {/if}
</div>

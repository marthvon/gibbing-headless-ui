<script lang="ts" module>
  export type { TabHeaderProps, TabItemProps, TabListProps } from "../_internal/tabs";
</script>

<script lang="ts">
  import type { Tab, TabItemProps, TabListProps } from "../_internal/tabs";
  import { ify } from "../utils";

  export let tabs: readonly Tab[];
  export let index: number;
  export let listClass: string | undefined = undefined;
  export let tabClass: string | undefined = undefined;
  export let list: TabListProps;
  export let item: (tab: Tab, at: number) => TabItemProps;
</script>

<div {...list} class={ify("tabs-list", listClass)}>
  {#each tabs as tab, at (tab.key)}
    <button type="button" {...item(tab, at)} class={ify("tabs-tab", tabClass)}>
      {#if typeof tab.label === "function"}{@render tab.label(at === index)}{:else}{tab.label}{/if}
    </button>
  {/each}
</div>

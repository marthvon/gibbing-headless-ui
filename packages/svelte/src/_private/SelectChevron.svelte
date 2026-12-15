<script lang="ts">
  import type { Content } from "../utils";

  export let chevron: Content | undefined = undefined;
</script>

{#if typeof chevron === "function"}
  {@render chevron()}
{:else}
  <span class="select-chevron" aria-hidden="true">
    {#if chevron}{chevron}{:else}<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4"><path d="m5 8 5 5 5-5" /></svg>{/if}
  </span>
{/if}

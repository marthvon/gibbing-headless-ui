<script lang="ts" module>
  export type { PagerProps } from "../_internal/pagination";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import PageSize from "../_private/PageSize.svelte";
  import { PAGE_SIZES } from "../_internal/table_layout";
  import { ify, type Content } from "../utils";

  export let page: number;
  export let pages: number;
  export let onpage: (page: number) => void;
  export let pageSize: number = 10;
  export let pageSizes: readonly number[] = PAGE_SIZES;
  export let onpagesize: ((size: number) => void) | undefined = undefined;
  export let label: string = "Pagination";
  export let className: string | undefined = undefined;
  export let sizeClass: string | undefined = undefined;
  export let buttonClass: string | undefined = undefined;
  export let sizeCaption: Content | undefined = undefined;
  export let previous: Content | undefined = undefined;
  export let next: Content | undefined = undefined;
  export let pageText: Snippet<[number, number]> | undefined = undefined;
</script>

<nav class={ify("pagination", className)} aria-label={label}>
  {#if onpagesize && pageSizes.length > 0}<PageSize {pageSize} {pageSizes} {onpagesize} {sizeClass} {sizeCaption} />{/if}
  <button type="button" class={ify("pagination-button", buttonClass)} disabled={page <= 0} onclick={() => onpage(page - 1)}>
    {#if typeof previous === "function"}{@render previous()}{:else}{previous ?? "Previous"}{/if}
  </button>
  {#if pageText}{@render pageText(page, pages)}{:else}<span class="pagination-text">Page {page + 1} of {pages}</span>{/if}
  <button type="button" class={ify("pagination-button", buttonClass)} disabled={page + 1 >= pages} onclick={() => onpage(page + 1)}>
    {#if typeof next === "function"}{@render next()}{:else}{next ?? "Next"}{/if}
  </button>
</nav>

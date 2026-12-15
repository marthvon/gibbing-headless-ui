<script lang="ts" module>
  export type { PagerProps } from "../_internal/pagination";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import PageSize from "../_private/PageSize.svelte";
  import { pageDigits, pageStep, pageTarget } from "../_internal/pagination";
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
  export let inputClass: string | undefined = undefined;
  export let sizeCaption: Content | undefined = undefined;
  export let previous: Content | undefined = undefined;
  export let next: Content | undefined = undefined;
  export let pageCaption: Content | undefined = undefined;
  export let pageTotal: Snippet<[number]> | undefined = undefined;

  let draft = "";

  $: draft = String(page + 1);
  $: width = Math.max(2, String(Math.max(pages, 1)).length);

  function go(to: number) {
    draft = String(to + 1);
    if (to !== page) onpage(to);
  }

  function commit() {
    const to = pageTarget(draft, pages);
    if (to === null) draft = String(page + 1);
    else go(to);
  }

  function typed(event: Event & { currentTarget: HTMLInputElement }) {
    draft = pageDigits(event.currentTarget.value);
    event.currentTarget.value = draft;
  }

  function pressed(event: KeyboardEvent) {
    if (event.key === "Enter") {
      event.preventDefault();
      commit();
    } else if (event.key === "Escape") {
      draft = String(page + 1);
    } else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      go(pageStep(pageTarget(draft, pages) ?? page, pages, event.key === "ArrowUp" ? 1 : -1));
    }
  }
</script>

<nav class={ify("pagination", className)} aria-label={label}>
  {#if onpagesize && pageSizes.length > 0}<PageSize {pageSize} {pageSizes} {onpagesize} {sizeClass} {sizeCaption} />{/if}
  <button type="button" class={ify("pagination-button", buttonClass)} disabled={page <= 0} onclick={() => onpage(page - 1)}>
    {#if typeof previous === "function"}{@render previous()}{:else}{previous ?? "Previous"}{/if}
  </button>
  <label class="pagination-jump">
    {#if typeof pageCaption === "function"}{@render pageCaption()}{:else}<span>{pageCaption ?? "Page"}</span>{/if}
    <input
      type="text"
      inputmode="numeric"
      autocomplete="off"
      size={width}
      value={draft}
      class={ify("pagination-input", inputClass)}
      onfocus={(event) => event.currentTarget.select()}
      oninput={typed}
      onkeydown={pressed}
      onblur={commit}
    />
    {#if pageTotal}{@render pageTotal(pages)}{:else}<span>of {pages}</span>{/if}
  </label>
  <button type="button" class={ify("pagination-button", buttonClass)} disabled={page + 1 >= pages} onclick={() => onpage(page + 1)}>
    {#if typeof next === "function"}{@render next()}{:else}{next ?? "Next"}{/if}
  </button>
</nav>

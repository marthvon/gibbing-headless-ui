<script lang="ts">
  import { ify, type Content } from "../utils";

  export let pageSize: number;
  export let pageSizes: readonly number[];
  export let onpagesize: (size: number) => void;
  export let sizeClass: string | undefined = undefined;
  export let sizeCaption: Content | undefined = undefined;
</script>

<label class="pagination-size">
  {#if typeof sizeCaption === "function"}{@render sizeCaption()}{:else}{sizeCaption ?? "Rows"}{/if}
  <select class={ify("pagination-size-select", sizeClass)} value={pageSize} onchange={(event) => onpagesize(Number(event.currentTarget.value))}>
    {#each pageSizes as size (size)}
      <option value={size}>{size}</option>
    {/each}
  </select>
</label>

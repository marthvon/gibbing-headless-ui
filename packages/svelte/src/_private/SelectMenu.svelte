<script lang="ts">
  import type { Snippet } from "svelte";
  import type { SelectOption } from "../_internal/select";
  import { ify, type Content } from "../utils";

  export let options: readonly SelectOption[];
  export let values: readonly string[];
  export let multiple: boolean;
  export let clearable: boolean;
  export let placeholder: string;
  export let optionClass: string | undefined = undefined;
  export let option: Snippet<[SelectOption]> | undefined = undefined;
  export let tick: Content<[boolean]> | undefined = undefined;
  export let pick: (value: string) => void;
</script>

{#snippet defaultTick(on: boolean, mark: string)}<span class="select-tick">{on ? mark : ""}</span>{/snippet}

{#if clearable && !multiple}
  <button type="button" class={ify("select-option", optionClass)} onclick={() => pick("")}>{placeholder}</button>
{/if}
{#each options as choice (choice.value)}
  <button
    type="button"
    class={ify("select-option", optionClass)}
    aria-pressed={multiple ? values.includes(choice.value) : undefined}
    onclick={() => pick(choice.value)}
  >
    {#if multiple}{#if typeof tick === "function"}{@render tick(values.includes(choice.value))}{:else}{@render defaultTick(values.includes(choice.value), tick ?? "✓")}{/if}{/if}
    {#if option}{@render option(choice)}{:else}{choice.label}{/if}
  </button>
{/each}

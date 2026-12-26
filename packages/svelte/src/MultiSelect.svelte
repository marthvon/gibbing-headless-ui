<script lang="ts" module>
  export type { ComboInput } from "./Combobox.svelte";
  export type { ComboOption, ComboSource } from "./_internal/combobox";
</script>

<script lang="ts" generics="T extends ComboOption">
  import type { Snippet } from "svelte";
  import Combobox, { type ComboInput } from "./Combobox.svelte";
  import { fieldOf, isField, type ComboOption, type ComboSource } from "./_internal/combobox";
  import { DropdownBPreset } from "./presets.client";
  import { ify } from "./utils";

  export let label: string;
  export let options: ComboSource<T>;
  export let value: readonly T[] = [];
  export let name: string | undefined = undefined;
  export let formId: string | undefined = undefined;
  export let preset: DropdownBPreset = DropdownBPreset.BOTTOM;
  export let delay: number = 250;
  export let minLength: number = 0;
  export let className: string | undefined = undefined;
  export let listClass: string | undefined = undefined;
  export let optionClass: string | undefined = undefined;
  export let field: Snippet<[ComboInput]>;
  export let chip: Snippet<[T, () => void]> | undefined = undefined;
  export let option: Snippet<[T, boolean]> | undefined = undefined;
  export let loading: Snippet | undefined = undefined;
  export let empty: Snippet<[string]> | undefined = undefined;
  export let failure: Snippet<[unknown, () => void]> | undefined = undefined;
  export let onchange: ((value: T[]) => void) | undefined = undefined;

  let root: HTMLDivElement;
  $: values = value.map((item) => item.value);

  function commit(next: T[]) {
    value = next;
    onchange?.(next);
  }

  function toggle(picked: string, choice: T) {
    commit(value.some((item) => item.value === picked) ? value.filter((item) => item.value !== picked) : [...value, choice]);
  }

  function remove(item: T) {
    commit(value.filter((entry) => entry.value !== item.value));
    fieldOf(root)?.focus();
  }

  function pressed(event: KeyboardEvent) {
    if (event.key !== "Backspace" || !value.length || !isField(event.target) || event.target.value) return;
    commit(value.slice(0, -1));
  }
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div bind:this={root} class={ify("multiselect", className)} onkeydown={pressed}>
  {#snippet defaultChip(item: T, drop: () => void)}
    <span class="multiselect-chip">
      <span class="multiselect-chip-label">{item.label}</span>
      <button type="button" class="multiselect-chip-remove" aria-label="Remove {item.label}" onclick={drop}>
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" /></svg>
      </button>
    </span>
  {/snippet}
  {#snippet chips()}
    {#each value as item (item.value)}{@render (chip ?? defaultChip)(item, () => remove(item))}{/each}
  {/snippet}
  <Combobox {label} {options} value={values} {formId} {preset} {delay} {minLength} {listClass} {optionClass} {field} {option} {loading} {empty} {failure}
    lead={value.length ? chips : undefined} onchange={toggle} />
  {#if name}
    {#each value as item (item.value)}<input type="hidden" {name} value={item.value} />{/each}
  {/if}
</div>

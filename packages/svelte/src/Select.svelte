<script lang="ts" module>
  export type { SelectOption } from "./_internal/select";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import DropdownB from "./DropdownB.svelte";
  import SelectChevron from "./_private/SelectChevron.svelte";
  import SelectMenu from "./_private/SelectMenu.svelte";
  import type { SelectOption } from "./_internal/select";
  import { DropdownBPreset } from "./presets.client";
  import { ify, type Content } from "./utils";

  export let label: string;
  export let options: readonly SelectOption[];
  export let value: string = "";
  export let values: readonly string[] = [];
  export let multiple: boolean = false;
  export let summary: string = "";
  export let placeholder: string = "—";
  export let clearable: boolean = false;
  export let labelled: boolean = true;
  export let error: string | null | undefined = undefined;
  export let formId: string | undefined = undefined;
  export let preset: DropdownBPreset = DropdownBPreset.BOTTOM;
  export let style: string | undefined = undefined;
  export let className: string | undefined = undefined;
  export let triggerClass: string | undefined = undefined;
  export let menuClass: string | undefined = undefined;
  export let optionClass: string | undefined = undefined;
  export let caption: Snippet<[string]> | undefined = undefined;
  export let trigger: Snippet<[SelectOption | undefined, string]> | undefined = undefined;
  export let option: Snippet<[SelectOption]> | undefined = undefined;
  export let tick: Content<[boolean]> | undefined = undefined;
  export let chevron: Content | undefined = undefined;
  export let message: Snippet<[string]> | undefined = undefined;
  export let onchange: ((value: string) => void) | undefined = undefined;
  export let ontoggle: ((value: string) => void) | undefined = undefined;

  $: selected = multiple ? undefined : options.find((choice) => choice.value === value);
  $: shown = multiple ? summary : (selected?.label ?? placeholder);

  function pick(next: string, close: () => void) {
    if (multiple) {
      ontoggle?.(next);
      return;
    }
    value = next;
    onchange?.(next);
    close();
  }
</script>

{#snippet defaultCaption(text: string)}<span class="field-label">{text}</span>{/snippet}
{#snippet defaultTrigger(choice: SelectOption | undefined, text: string)}
  {#if option && choice}{@render option(choice)}{:else}<span class="select-value" title={text}>{text}</span>{/if}
{/snippet}
{#snippet defaultMessage(text: string)}<span class="field-error">{text}</span>{/snippet}

<div class={ify("field", className)} {style}>
  {#if labelled}{@render (caption ?? defaultCaption)(label)}{/if}
  <DropdownB {preset} {label} {formId} stretch className="select-dropdown" triggerClass="select-button" menuClass={ify("select-menu", menuClass)}>
    {#snippet children()}
      <span class={ify("field-box select-trigger", error && "field-invalid", triggerClass)}>
        {@render (trigger ?? defaultTrigger)(selected, shown)}
        <SelectChevron {chevron} />
      </span>
    {/snippet}
    {#snippet menu(close)}<SelectMenu {options} {values} {multiple} {clearable} {placeholder} {optionClass} {option} {tick} pick={(next) => pick(next, close)} />{/snippet}
  </DropdownB>
  {#if labelled && error}{@render (message ?? defaultMessage)(error)}{/if}
</div>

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
  import { ify, twId, type Content } from "./utils";

  export let label: string;
  export let options: readonly SelectOption[];
  export let value: string = "";
  export let values: readonly string[] = [];
  export let multiple: boolean = false;
  export let summary: string = "";
  export let placeholder: string = "—";
  export let clearable: boolean = false;
  export let error: string | null | undefined = undefined;
  export let formId: string | undefined = undefined;
  export let preset: DropdownBPreset = DropdownBPreset.BOTTOM;
  export let style: string | undefined = undefined;
  export let className: string | undefined = undefined;
  export let boxClass: string | undefined = undefined;
  export let menuClass: string | undefined = undefined;
  export let optionClass: string | undefined = undefined;
  export let caption: Snippet<[string]> | undefined = undefined;
  export let message: Snippet<[string | undefined, string]> | undefined = undefined;
  export let trigger: Snippet<[SelectOption | undefined, string]> | undefined = undefined;
  export let option: Snippet<[SelectOption]> | undefined = undefined;
  export let tick: Content<[boolean]> | undefined = undefined;
  export let chevron: Content | undefined = undefined;
  export let onchange: ((value: string) => void) | undefined = undefined;
  export let ontoggle: ((value: string) => void) | undefined = undefined;

  const messageId = `${twId("select", label, formId)}-message`;
  $: selected = multiple ? undefined : options.find((choice) => choice.value === value);
  $: empty = multiple ? values.length === 0 : !selected;
  $: shown = multiple ? (summary || placeholder) : (selected?.label ?? placeholder);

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

{#snippet defaultTrigger(choice: SelectOption | undefined, text: string)}
  {#if option && choice}{@render option(choice)}{:else}<span class="select-value" title={text}>{text}</span>{/if}
{/snippet}
{#snippet defaultCaption(text: string)}<span class="select-b-label">{text}</span>{/snippet}
{#snippet defaultMessage(text: string | undefined, target: string)}<p id={target} aria-live="polite" class="select-b-message">{text || "ㅤ"}</p>{/snippet}

<div class={ify("select-b", className)} {style}>
  <div class="select-b-frame">
    <DropdownB {preset} {label} {formId} stretch className="select-dropdown" triggerClass="select-button" menuClass={ify("select-menu", menuClass)}>
      {#snippet children()}
        <span class={ify("select-trigger select-b-box", boxClass)} data-empty={empty || undefined} data-invalid={error ? true : undefined}>
          {@render (trigger ?? defaultTrigger)(selected, shown)}
          <SelectChevron {chevron} />
        </span>
      {/snippet}
      {#snippet menu(close)}<SelectMenu {options} {values} {multiple} {clearable} {placeholder} {optionClass} {option} {tick} pick={(next) => pick(next, close)} />{/snippet}
    </DropdownB>
    {@render (caption ?? defaultCaption)(label)}
  </div>
  {@render (message ?? defaultMessage)(error ?? undefined, messageId)}
</div>

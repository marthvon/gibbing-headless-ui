<script lang="ts" module>
  export type { RadioOption } from "./_internal/radio_group";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import { radioName, type RadioOption } from "./_internal/radio_group";
  import { RadioFrame, RadioLayout, RadioPreset } from "./presets.client";
  import { ify, twId } from "./utils";

  export let label: string;
  export let options: readonly RadioOption[];
  export let value: string = "";
  export let name: string | undefined = undefined;
  export let formId: string | undefined = undefined;
  export let preset: RadioPreset = RadioPreset.DOT;
  export let layout: RadioLayout = RadioLayout.COLUMN;
  export let frame: RadioFrame = RadioFrame.PLAIN;
  export let labelled: boolean = true;
  export let error: string | null | undefined = undefined;
  export let disabled: boolean = false;
  export let required: boolean = false;
  export let className: string | undefined = undefined;
  export let groupClass: string | undefined = undefined;
  export let optionClass: string | undefined = undefined;
  export let caption: Snippet<[string, string]> | undefined = undefined;
  export let indicator: Snippet<[RadioOption, boolean]> | undefined = undefined;
  export let text: Snippet<[RadioOption, boolean]> | undefined = undefined;
  export let message: Snippet<[string, string]> | undefined = undefined;
  export let onchange: ((value: string) => void) | undefined = undefined;

  const group = twId("radio-group", label, formId);
  const captionId = `${group}-label`;
  const messageId = `${group}-message`;

  function pick(next: string) {
    value = next;
    onchange?.(next);
  }
</script>

{#snippet defaultCaption(title: string, id: string)}<span {id} class="radio-caption">{title}</span>{/snippet}
{#snippet defaultIndicator(option: RadioOption)}<span class="radio-mark" aria-hidden="true">{option.mark ?? ""}</span>{/snippet}
{#snippet defaultText(option: RadioOption)}{#if option.label}<span class="radio-text">{option.label}</span>{/if}{/snippet}
{#snippet defaultMessage(problem: string, id: string)}<p {id} class="field-error">{problem}</p>{/snippet}

<div class={ify("field", className)}>
  {#if labelled}{@render (caption ?? defaultCaption)(label, captionId)}{/if}
  <div
    role="radiogroup"
    aria-label={labelled ? undefined : label}
    aria-labelledby={labelled ? captionId : undefined}
    aria-describedby={error ? messageId : undefined}
    aria-invalid={error ? true : undefined}
    aria-required={required || undefined}
    class={ify("radio-group", layout, frame, preset, groupClass)}
    style:--radio-count={options.length}
    style:--radio-half={Math.ceil(options.length / 2)}
  >
    {#each options as option (option.value)}
      {@const checked = option.value === value}
      <label class={ify("radio-option", optionClass)}>
        <input
          type="radio"
          class="sr-only"
          name={name ?? group}
          value={option.value}
          {checked}
          disabled={disabled || option.disabled}
          {required}
          aria-label={radioName(option)}
          onchange={() => pick(option.value)}
        />
        {@render (indicator ?? defaultIndicator)(option, checked)}
        {@render (text ?? defaultText)(option, checked)}
      </label>
    {/each}
  </div>
  {#if error}{@render (message ?? defaultMessage)(error, messageId)}{/if}
</div>

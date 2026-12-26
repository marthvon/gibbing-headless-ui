<script lang="ts" module>
  export type { TextboxAction, TextMode } from "./_internal/textbox";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import { clearField, guardInput, inputType, type TextboxAction, type TextField, type TextGuard, type TextMode } from "./_internal/textbox";
  import { ify, twId } from "./utils";

  export let label: string | undefined = undefined;
  export let error: string | null | undefined = undefined;
  export let value: string = "";
  export let formId: string | undefined = undefined;
  export let maxLength: number | undefined = undefined;
  export let mode: TextMode = "text";
  export let guard: TextGuard | undefined = undefined;
  export let height: number = 2.75;
  export let wrap: boolean = false;
  export let className: string | undefined = undefined;
  export let boxClass: string | undefined = undefined;
  export let style: string | undefined = undefined;
  export let ref: TextField | undefined = undefined;
  let box: HTMLInputElement | HTMLTextAreaElement | undefined;
  $: ref = box;
  export let secret: boolean = false;
  export let revealed: boolean = false;
  export let onreveal: ((revealed: boolean) => void) | undefined = undefined;
  export let action: Snippet<[TextboxAction]> | undefined = undefined;
  export let lead: Snippet | undefined = undefined;
  export let caption: Snippet<[string, string]> | undefined = undefined;
  export let message: Snippet<[string | undefined, string]> | undefined = undefined;

  const id = twId("textbox", label, formId);
  const messageId = `${id}-message`;
  $: hidden = secret && height <= 3.25;
  $: control = { target: id, revealed, reveal: () => { revealed = !revealed; onreveal?.(revealed); }, clear: () => clearField(box) } satisfies TextboxAction;
  $: guarded = guard ? guardInput(guard) : undefined;
  $: boxClasses = ify("textbox-b-box", !wrap && "whitespace-nowrap", action && !lead && "textbox-action-space", boxClass);
  $: boxHeight = lead && height <= 3.25 ? undefined : `${height}rem`;
</script>

{#snippet defaultCaption(text: string, target: string)}<label for={target} class="textbox-b-label textbox-b-float">{text}</label>{/snippet}
{#snippet defaultMessage(text: string | undefined, target: string)}<p id={target} aria-live="polite" class="textbox-b-message">{text || "ㅤ"}</p>{/snippet}

<div class={ify("textbox-b", className)}>
  <div class={ify("textbox-b-frame", lead && "textbox-b-lead", lead && action && "textbox-action-space")} data-invalid={lead && error ? "" : undefined}
    style={lead ? style : undefined} style:min-height={lead ? `${height}rem` : undefined}>
    {#if lead}{@render lead()}{/if}
    {#if height > 3.25}
      <textarea
        {...$$restProps}
        bind:this={box}
        bind:value
        {id}
        inputmode={mode}
        maxlength={maxLength}
        placeholder="ㅤ"
        aria-invalid={!!error}
        aria-describedby={messageId}
        class={boxClasses}
        style={lead ? undefined : style}
        style:height={boxHeight}
        onbeforeinput={guarded}
      ></textarea>
    {:else}
      <input
        {...$$restProps}
        bind:this={box}
        bind:value
        {id}
        type={hidden && !revealed ? "password" : inputType(mode)}
        inputmode={mode}
        maxlength={maxLength}
        placeholder="ㅤ"
        aria-invalid={!!error}
        aria-describedby={messageId}
        class={boxClasses}
        style={lead ? undefined : style}
        style:height={boxHeight}
        onbeforeinput={guarded}
      />
    {/if}
    {#if label}{@render (caption ?? defaultCaption)(label, id)}{/if}
    {#if action}{@render action(control)}{/if}
  </div>
  {@render (message ?? defaultMessage)(error ?? undefined, messageId)}
</div>

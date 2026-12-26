<script lang="ts" module>
  export type { TextboxAction } from "./_internal/textbox";
</script>

<script lang="ts">
  import { createEventDispatcher, type Snippet } from "svelte";
  import { clearField, guardInput, type TextboxAction, type TextGuard } from "./_internal/textbox";
  import { ify, twId } from "./utils";

  const modeTypes: Record<string, string> = { none: "text", numeric: "number", decimal: "number" };

  export let formId: string | undefined = undefined;
  export let label: string | undefined = undefined;
  export let value: string = "";
  export let maxLength: number | undefined = undefined;
  export let mode: "text"|"search"|"none"|"tel"|"url"|"email"|"numeric"|"decimal" = "text";
  export let guard: TextGuard | undefined = undefined;
  export let height: number = 2.25;
  export let wrap: boolean = false;
  export let text_size: string = "text-base";
  export let border_active: string | undefined = undefined;
  export let border_error: string = "border-red-600";
  export let className: string | undefined = undefined;
  export let boxClass: string | undefined = undefined;
  export let labelClass: string | undefined = undefined;
  export let error: string | null | undefined = undefined;
  export let secret: boolean = false;
  export let revealed: boolean = false;
  export let onreveal: ((revealed: boolean) => void) | undefined = undefined;
  export let action: Snippet<[TextboxAction]> | undefined = undefined;
  export let lead: Snippet | undefined = undefined;

  const dispatch = createEventDispatcher<{ blur: FocusEvent & { currentTarget: HTMLInputElement | HTMLTextAreaElement } }>();

  export let ref: HTMLInputElement | HTMLTextAreaElement | undefined = undefined;
  let box: HTMLInputElement | HTMLTextAreaElement | undefined;
  $: ref = box;

  const form_uuid = twId("textbox", label, formId);
  $: hidden = secret && height <= 3.25;
  $: control = { target: form_uuid, revealed, reveal: () => { revealed = !revealed; onreveal?.(revealed); }, clear: () => clearField(box) } satisfies TextboxAction;
  $: boxClasses = ify("peer textbox-a0", text_size, boxClass, !wrap && "whitespace-nowrap", action && "textbox-action-space", error ? border_error : ify("textbox-a1", border_active));
  $: guardCallback = guard ? guardInput(guard) : undefined;
</script>

<div class={ify("relative m-2", lead ? "textbox-a-led" : "flex flex-col", className)} style:--textbox-action-top="{height / 2}rem">
  {#if lead}<div class="textbox-a-lead">{@render lead()}</div>{/if}
  {#if height > 3.25}
    <textarea {...$$restProps} bind:this={box} class={boxClasses} on:beforeinput={guardCallback} on:input={(e) => (value = e.currentTarget.value)}
      style:height="{height}rem" inputmode={mode} id={form_uuid} placeholder="ㅤ" on:blur={(e) => dispatch("blur", e)} maxlength={maxLength} {value}></textarea>
  {:else}
    <input {...$$restProps} bind:this={box} class={boxClasses} style:height="{height}rem"
      type={hidden && !revealed ? "password" : (modeTypes[mode] ?? mode)} maxlength={maxLength} {value} on:input={(e) => (value = e.currentTarget.value)}
      inputmode={mode} id={form_uuid} placeholder="ㅤ" on:blur={(e) => dispatch("blur", e)} on:beforeinput={guardCallback} />
  {/if}
  {#if error}
    <label class={ify("textbox-text-a textbox-error-a pointer-events-none", labelClass)} for={form_uuid}>{error}</label>
  {:else}
    <label class={ify("textbox-text-a textbox-label-a pointer-events-none", labelClass)} for={form_uuid}>{label}</label>
  {/if}
  {#if action}{@render action(control)}{/if}
</div>

<script lang="ts" module>
  import type { TextGuard } from "./_internal/textbox";
  export type { TimeStep, TimeUnit } from "./_internal/time_format";

  export type TimeInput = {
    formId: string | undefined;
    label: string | undefined;
    value: string;
    maxLength: number;
    guard: TextGuard;
    style: string;
    "aria-haspopup": "dialog";
    "aria-expanded": boolean;
    "aria-controls": string;
    oninput: (event: Event & { currentTarget: HTMLInputElement | HTMLTextAreaElement }) => void;
    onblur: (event: FocusEvent) => void;
  };
</script>

<script lang="ts">
  import { onDestroy, type Snippet } from "svelte";
  import DropdownB from "./DropdownB.svelte";
  import TimeWheel from "./_private/TimeWheel.svelte";
  import {
    completeTime, formatTime, parseTime, readTime, timeGuard, timeLayout, timeLength, timeSteps, unitStep, writeTime, type TimeStep, type TimeUnit
  } from "./_internal/time_format";
  import { UNIT_LABELS, ZERO, wheelIndex, wheelItems, wheelPick } from "./_internal/time_picker";
  import { DropdownBPreset } from "./presets.client";

  export let value: string | undefined = undefined;
  export let format: string = "HH:mm";
  export let minuteStep: TimeStep = 1;
  export let secondStep: TimeStep = 1;
  export let formId: string | undefined = undefined;
  export let label: string | undefined = undefined;
  export let preset: DropdownBPreset = DropdownBPreset.BOTTOM;
  export let className: string | undefined = undefined;
  export let menuClass: string | undefined = undefined;
  export let wheelClass: string | undefined = undefined;
  export let optionClass: string | undefined = undefined;
  export let unitLabel: (unit: TimeUnit) => string = (unit) => UNIT_LABELS[unit];
  export let oninput: ((time: string) => void) | undefined = undefined;
  export let onchange: ((time: string) => void) | undefined = undefined;
  export let field: Snippet<[TimeInput]>;

  let root: HTMLDivElement;
  let open = false;
  let selected = value ?? "";
  let committed = selected;
  let text = formatTime(selected, format);
  let settle: ReturnType<typeof setTimeout> | undefined;

  $: if (value !== undefined) selected = committed = value;
  $: text = formatTime(selected, format);
  $: layout = timeLayout(format);
  $: steps = timeSteps(minuteStep, secondStep);
  $: guard = timeGuard(format, steps);
  $: time = readTime(selected);
  onDestroy(() => clearTimeout(settle));

  function show(event: Event) {
    const target = event.target;
    if ((target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) && !target.closest(".dropdown-b-menu")) open = true;
  }

  function left(event: FocusEvent) {
    if (!(event.relatedTarget instanceof Node && root.contains(event.relatedTarget))) open = false;
  }

  function pressed(event: KeyboardEvent) {
    if (event.key !== "Escape" || !open) return;
    event.stopPropagation();
    open = false;
  }

  function commit(next: string) {
    clearTimeout(settle);
    if (next === committed) return;
    committed = next;
    onchange?.(next);
  }

  function pick(unit: TimeUnit, index: number) {
    selected = writeTime(wheelPick(unit, index, readTime(selected) ?? ZERO, layout, unitStep(unit, steps)), format);
    oninput?.(selected);
    clearTimeout(settle);
    settle = setTimeout(() => commit(selected), 150);
  }

  function typed(event: Event & { currentTarget: HTMLInputElement | HTMLTextAreaElement }) {
    const deleting = event instanceof InputEvent && event.inputType.startsWith("delete");
    text = completeTime(event.currentTarget.value, format, !deleting);
    if (event.currentTarget.value !== text) event.currentTarget.value = text;
    const next = parseTime(text, format, steps);
    if (next && next !== selected) {
      selected = next;
      oninput?.(next);
    }
  }

  function leave() {
    if (text === "") {
      selected = "";
      return commit("");
    }
    const next = parseTime(text, format, steps);
    if (next) {
      selected = next;
      commit(next);
    } else text = formatTime(selected, format);
  }

  $: input = {
    formId,
    label,
    value: text,
    maxLength: timeLength(format),
    guard,
    "aria-haspopup": "dialog",
    oninput: typed,
    onblur: leave
  } satisfies Omit<TimeInput, "style" | "aria-expanded" | "aria-controls">;
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div bind:this={root} onfocusin={show} onclick={show} onfocusout={left} onkeydown={pressed}>
  <DropdownB bind:open {preset} {label} {formId} {className} menuClass={menuClass}>
    {#snippet anchor(at)}{@render field({ ...input, style: at.style, "aria-expanded": at.open, "aria-controls": at.menuId })}{/snippet}
    {#snippet menu()}
      <div class="time-wheels">
        {#each layout.units as unit (unit)}
          <TimeWheel items={wheelItems(unit, layout, unitStep(unit, steps))} index={wheelIndex(unit, time, layout, unitStep(unit, steps))} label={unitLabel(unit)}
            visible={open} {wheelClass} {optionClass} onpick={(index) => pick(unit, index)} />
        {/each}
      </div>
    {/snippet}
  </DropdownB>
</div>

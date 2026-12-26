<script lang="ts" module>
  export type { DateInput } from "./DatePickerInput.svelte";
  export type {
    CalendarDay, CalendarDayOptions, CalendarDayPart, CalendarDays, CalendarPickerProps, CalendarReminderData, CalendarWeekday, DateRange, DateRangeMark, DayCtx, HeadingCtx,
    WeekdayCtx
  } from "./_internal/calendar";
</script>

<script lang="ts" generics="R extends CalendarReminderData = CalendarReminderData">
  import type { Snippet } from "svelte";
  import type { DateInput } from "./DatePickerInput.svelte";
  import DateRangePicker from "./DateRangePicker.svelte";
  import DropdownB from "./DropdownB.svelte";
  import {
    rangeDayClass, type CalendarDay, type CalendarDayPart, type CalendarDays, type CalendarPickerProps, type CalendarReminderData, type CalendarWeekday, type DateRange,
    type DateRangeMark, type HeadingCtx, type WeekdayCtx
  } from "./_internal/calendar";
  import { completeRange, formatRange, parseRange, rangeGuard } from "./_internal/date_format";
  import { CalendarNav, CalendarPreset, CalendarTransition, DropdownBPreset } from "./presets.client";
  import { ify, type Content } from "./utils";

  export let value: DateRange | undefined = undefined;
  export let formId: string | undefined = undefined;
  export let label: string | undefined = undefined;
  export let format: string = "YYYY-MM-DD";
  export let separator: string = " – ";
  export let locale: string | undefined = undefined;
  export let className: string | undefined = undefined;
  export let headingClass: string | undefined = undefined;
  export let monthTextClass: string | undefined = undefined;
  export let todayTextClass: string | undefined = undefined;
  export let gridClass: string | undefined = undefined;
  export let cellClass: string | undefined = undefined;
  export let weekdayClass: string | undefined = undefined;
  export let dayClass: ((day: CalendarDay, part: CalendarDayPart) => string | false | null | undefined) | undefined = undefined;
  export let dayTextClass: ((day: CalendarDay) => string | false | null | undefined) | undefined = undefined;
  export let weekdayTextClass: ((weekday: WeekdayCtx) => string | false | null | undefined) | undefined = undefined;
  export let rangeClass: (day: CalendarDay, mark: DateRangeMark) => string | false | null | undefined = rangeDayClass;
  export let pickerClass: string | undefined = undefined;
  export let menuClass: string | undefined = undefined;
  export let preset: DropdownBPreset = DropdownBPreset.BOTTOM;
  export let calendarPreset: CalendarPreset = CalendarPreset.LEFT;
  export let nav: CalendarNav = CalendarNav.AFTER;
  export let transition: CalendarTransition = CalendarTransition.SLIDE;
  export let weekStart: CalendarWeekday | undefined = undefined;
  export let outsideDays: boolean = true;
  export let days: CalendarDays<R> | undefined = undefined;
  export let oninput: ((range: DateRange) => void) | undefined = undefined;
  export let onchange: ((range: DateRange) => void) | undefined = undefined;
  export let prev: Content = "‹";
  export let next: Content = "›";
  export let today: Content | undefined = undefined;
  export let heading: Snippet<[HeadingCtx]> | undefined = undefined;
  export let monthPicker: Snippet<[CalendarPickerProps]> | undefined = undefined;
  export let yearPicker: Snippet<[CalendarPickerProps]> | undefined = undefined;
  export let weekday: Snippet<[WeekdayCtx]> | undefined = undefined;
  export let day: Snippet<[CalendarDay]> | undefined = undefined;
  export let dayMini: Snippet<[CalendarDay]> | undefined = undefined;
  export let reminder: Snippet<[R, CalendarDay]> | undefined = undefined;
  export let reminderMini: Snippet<[R, CalendarDay]> | undefined = undefined;
  export let children: Snippet | undefined = undefined;
  export let field: Snippet<[DateInput]>;

  let root: HTMLDivElement;
  let open = false;
  let selected: DateRange = value ?? { from: "", to: "" };
  let draft: DateRange | undefined;
  let text = formatRange(selected, format, separator);

  $: valueFrom = value?.from;
  $: valueTo = value?.to;
  $: adopt(valueFrom, valueTo);
  $: reformat(format, separator);
  $: guard = rangeGuard(format, separator);

  function adopt(from: string | undefined, to: string | undefined) {
    if (from === undefined || to === undefined) return;
    selected = { from, to };
    draft = undefined;
    text = formatRange(selected, format, separator);
  }

  function reformat(pattern: string, between: string) {
    text = formatRange(draft ?? selected, pattern, between);
  }

  function show(event: Event) {
    const target = event.target;
    if ((target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) && !target.closest(".dropdown-b-menu")) open = true;
  }

  function close() {
    open = false;
    draft = undefined;
    text = formatRange(selected, format, separator);
  }

  function left(event: FocusEvent) {
    if (!(event.relatedTarget instanceof Node && root.contains(event.relatedTarget))) close();
  }

  function pressed(event: KeyboardEvent) {
    if (event.key !== "Escape" || !open) return;
    event.stopPropagation();
    if (!draft) return close();
    draft = undefined;
    text = formatRange(selected, format, separator);
    oninput?.(selected);
  }

  function commit(range: DateRange) {
    selected = range;
    draft = undefined;
    text = formatRange(range, format, separator);
    oninput?.(range);
    onchange?.(range);
  }

  function typed(event: Event & { currentTarget: HTMLInputElement | HTMLTextAreaElement }) {
    const deleting = event instanceof InputEvent && event.inputType.startsWith("delete");
    text = completeRange(event.currentTarget.value, format, separator, !deleting);
    if (event.currentTarget.value !== text) event.currentTarget.value = text;
  }

  function leave() {
    if (text === formatRange(draft ?? selected, format, separator)) return;
    if (text === "") return commit({ from: "", to: "" });
    const range = parseRange(text, format, separator);
    if (range) commit(range);
    else text = formatRange(draft ?? selected, format, separator);
  }

  function picking(range: DateRange) {
    draft = range.from && !range.to ? range : undefined;
    text = formatRange(range, format, separator);
    oninput?.(range);
  }

  function picked(range: DateRange) {
    selected = range;
    draft = undefined;
    text = formatRange(range, format, separator);
    onchange?.(range);
    open = false;
  }

  $: input = {
    formId,
    label,
    value: text,
    maxLength: format.length * 2 + separator.length,
    guard,
    "aria-haspopup": "dialog",
    oninput: typed,
    onblur: leave
  } satisfies Omit<DateInput, "style" | "aria-expanded" | "aria-controls">;
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div bind:this={root} onfocusin={show} onclick={show} onfocusout={left} onkeydown={pressed}>
  <DropdownB bind:open {preset} {label} {formId} {className} {menuClass}>
    {#snippet anchor(at)}{@render field({ ...input, style: at.style, "aria-expanded": at.open, "aria-controls": at.menuId })}{/snippet}
    {#snippet menu()}
      <DateRangePicker value={draft ?? selected} {label} {locale} preset={calendarPreset} {nav} {transition} {weekStart} {outsideDays}
        className={ify("daterangepicker-popup", pickerClass)} {headingClass} {monthTextClass} {todayTextClass} {gridClass} {cellClass} {weekdayClass} {dayClass} {dayTextClass}
        {weekdayTextClass} {rangeClass} {days} {prev} {next} {today} {heading} {monthPicker} {yearPicker} {weekday} {day} {dayMini} {reminder} {reminderMini} {children}
        oninput={picking} onchange={picked} />
    {/snippet}
  </DropdownB>
</div>

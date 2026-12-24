<script lang="ts" module>
  import type { TextGuard } from "./_internal/textbox";

  export type DateInput = {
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

<script lang="ts" generics="R extends CalendarReminderData = CalendarReminderData">
  import type { Snippet } from "svelte";
  import type {
    CalendarDay, CalendarDayPart, CalendarDays, CalendarPickerProps, CalendarReminderData, CalendarWeekday, HeadingCtx, WeekdayCtx
  } from "./_internal/calendar";
  import DatePicker from "./DatePicker.svelte";
  import DropdownB from "./DropdownB.svelte";
  import { completeDate, dateGuard, formatDate, parseDate } from "./_internal/date_format";
  import { CalendarNav, CalendarPreset, CalendarTransition, DropdownBPreset } from "./presets.client";
  import { ify, type Content } from "./utils";

  export let value: string | undefined = undefined;
  export let formId: string | undefined = undefined;
  export let label: string | undefined = undefined;
  export let format: string = "YYYY-MM-DD";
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
  export let pickerClass: string | undefined = undefined;
  export let menuClass: string | undefined = undefined;
  export let preset: DropdownBPreset = DropdownBPreset.BOTTOM;
  export let calendarPreset: CalendarPreset = CalendarPreset.LEFT;
  export let nav: CalendarNav = CalendarNav.AFTER;
  export let transition: CalendarTransition = CalendarTransition.SLIDE;
  export let weekStart: CalendarWeekday | undefined = undefined;
  export let outsideDays: boolean = true;
  export let days: CalendarDays<R> | undefined = undefined;
  export let oninput: ((iso: string) => void) | undefined = undefined;
  export let onchange: ((iso: string) => void) | undefined = undefined;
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
  export let ref: HTMLInputElement | undefined = undefined;

  let root: HTMLDivElement;
  let open = false;
  let selected = value ?? "";
  let text = formatDate(selected, format);

  $: if (value !== undefined) selected = value;
  $: text = formatDate(selected, format);
  $: guard = dateGuard(format);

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

  function commit(iso: string) {
    selected = iso;
    text = formatDate(iso, format);
    oninput?.(iso);
    onchange?.(iso);
    open = false;
  }

  function typed(event: Event & { currentTarget: HTMLInputElement | HTMLTextAreaElement }) {
    const deleting = event instanceof InputEvent && event.inputType.startsWith("delete");
    text = completeDate(event.currentTarget.value, format, !deleting);
    if (event.currentTarget.value !== text) event.currentTarget.value = text;
  }

  function leave() {
    if (text === "") return commit("");
    const iso = parseDate(text, format);
    if (iso) commit(iso);
    else text = formatDate(selected, format);
  }

  $: input = {
    formId,
    label,
    value: text,
    maxLength: format.length,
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
      <DatePicker bind:ref value={selected} {formId} {label} {locale} preset={calendarPreset} {nav} {transition} {weekStart} {outsideDays}
        className={ify("datepicker-popup", pickerClass)} {headingClass} {monthTextClass} {todayTextClass} {gridClass} {cellClass} {weekdayClass} {dayClass} {dayTextClass}
        {weekdayTextClass} {days} {prev} {next} {today} {heading} {monthPicker} {yearPicker} {weekday} {day} {dayMini} {reminder} {reminderMini} {children}
        oninput={(iso) => { selected = iso; oninput?.(iso); }}
        onchange={(iso) => { selected = iso; onchange?.(iso); open = false; }} />
    {/snippet}
  </DropdownB>
</div>

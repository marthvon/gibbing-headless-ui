<script lang="ts" module>
  export type {
    CalendarDay, CalendarDayOptions, CalendarDayPart, CalendarDays, CalendarPickerProps, CalendarReminderData, CalendarWeekday, DateRange, DateRangeMark, DayCtx, HeadingCtx,
    WeekdayCtx
  } from "./_internal/calendar";
</script>

<script lang="ts" generics="R extends CalendarReminderData = CalendarReminderData">
  import type { Snippet } from "svelte";
  import Calendar from "./Calendar.svelte";
  import {
    orderedRange, rangeDayClass, rangeMark, rangeSpan, type CalendarDay, type CalendarDayPart, type CalendarDays, type CalendarPickerProps, type CalendarReminderData,
    type CalendarWeekday, type DateRange, type DateRangeMark, type HeadingCtx, type WeekdayCtx
  } from "./_internal/calendar";
  import { CalendarNav, CalendarPreset, CalendarTransition } from "./presets.client";
  import { ify, type Content } from "./utils";

  export let value: DateRange | undefined = undefined;
  export let label: string | undefined = undefined;
  export let locale: string | undefined = undefined;
  export let preset: CalendarPreset = CalendarPreset.LEFT;
  export let nav: CalendarNav = CalendarNav.AFTER;
  export let transition: CalendarTransition = CalendarTransition.SLIDE;
  export let weekStart: CalendarWeekday | undefined = undefined;
  export let outsideDays: boolean = true;
  export let className: string | undefined = undefined;
  export let headingClass: string | undefined = undefined;
  export let monthTextClass: string | undefined = undefined;
  export let todayTextClass: string | undefined = undefined;
  export let weekdayClass: string | undefined = undefined;
  export let gridClass: string | undefined = undefined;
  export let cellClass: string | undefined = undefined;
  export let dayClass: ((day: CalendarDay, part: CalendarDayPart) => string | false | null | undefined) | undefined = undefined;
  export let dayTextClass: ((day: CalendarDay) => string | false | null | undefined) | undefined = undefined;
  export let weekdayTextClass: ((weekday: WeekdayCtx) => string | false | null | undefined) | undefined = undefined;
  export let rangeClass: (day: CalendarDay, mark: DateRangeMark) => string | false | null | undefined = rangeDayClass;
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

  let internal: DateRange = { from: "", to: "" };
  let start = "";
  let before: DateRange = internal;
  let hovered: string | undefined;
  let reported = "";

  $: current = value ?? internal;
  $: valueFrom = value?.from;
  $: valueTo = value?.to;
  $: settle(valueFrom, valueTo);
  $: span = rangeSpan(start ? orderedRange(start, hovered ?? start) : current);
  $: chosen = start ? [start] : [current.from, current.to].filter(Boolean);
  $: classOf = (date: CalendarDay, part: CalendarDayPart) =>
    ify(part === "cell" && rangeClass(date, rangeMark(date, span, outsideDays, start !== "")), dayClass?.(date, part));

  function settle(from: string | undefined, to: string | undefined) {
    if (`${from}|${to}` !== reported) start = "";
  }

  function report(range: DateRange, done: boolean) {
    reported = `${range.from}|${range.to}`;
    oninput?.(range);
    if (done) onchange?.(range);
  }

  function pick(date: CalendarDay) {
    if (!start) {
      before = current;
      start = date.iso;
      report({ from: date.iso, to: "" }, false);
      return;
    }
    const range = orderedRange(start, date.iso);
    start = "";
    if (value === undefined) internal = range;
    report(range, true);
  }

  function pressed(event: KeyboardEvent) {
    if (event.key !== "Escape" || !start) return;
    event.stopPropagation();
    start = "";
    report(before, false);
  }
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class={ify("daterangepicker", className)} onkeydown={pressed}>
  <Calendar selected={chosen} {label} {locale} {preset} {nav} {transition} {weekStart} {outsideDays} {headingClass} {monthTextClass}
    {todayTextClass} {weekdayClass} {gridClass} {cellClass} dayClass={classOf} {dayTextClass} {weekdayTextClass} {days} {prev} {next} {today} {heading} {monthPicker} {yearPicker}
    {weekday} {day} {dayMini} {reminder} {reminderMini} onday={pick} onhover={(date) => (hovered = date?.iso)} />
  {#if children}
    <div class="daterangepicker-footer">{@render children()}</div>
  {/if}
</div>

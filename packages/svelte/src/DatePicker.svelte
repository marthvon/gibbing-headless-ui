<script lang="ts" module>
  export type {
    CalendarDay, CalendarDayOptions, CalendarDayPart, CalendarDays, CalendarPickerProps, CalendarReminderData, CalendarWeekday, DayCtx, HeadingCtx, WeekdayCtx
  } from "./_internal/calendar";
</script>

<script lang="ts" generics="R extends CalendarReminderData = CalendarReminderData">
  import type { Snippet } from "svelte";
  import Calendar from "./Calendar.svelte";
  import type {
    CalendarDay, CalendarDayPart, CalendarDays, CalendarPickerProps, CalendarReminderData, CalendarWeekday, HeadingCtx, WeekdayCtx
  } from "./_internal/calendar";
  import { CalendarNav, CalendarPreset, CalendarTransition } from "./presets.client";
  import { ify, twId, type Content } from "./utils";

  export let value: string | undefined = undefined;
  export let formId: string | undefined = undefined;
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
  export let ref: HTMLInputElement | undefined = undefined;

  const id = twId("datepicker", label, formId);
  let internalSelected = "";

  $: selected = value !== undefined ? value : internalSelected;

  function select(date: CalendarDay) {
    if (value === undefined) internalSelected = date.iso;
    oninput?.(date.iso);
    onchange?.(date.iso);
  }
</script>

<div class={ify("datepicker", className)}>
  <input {id} type="hidden" bind:this={ref} value={selected} />
  <Calendar {selected} {label} {locale} {preset} {nav} {transition} {weekStart} {outsideDays} {headingClass} {monthTextClass} {todayTextClass} {weekdayClass} {gridClass}
    {cellClass} {dayClass} {dayTextClass} {weekdayTextClass} {days} {prev} {next} {today} {heading} {monthPicker} {yearPicker} {weekday} {day} {dayMini} {reminder}
    {reminderMini} onday={select} />
  {#if children}
    <div class="datepicker-footer">{@render children()}</div>
  {/if}
</div>

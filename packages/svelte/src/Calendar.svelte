<script lang="ts" module>
  export type {
    CalendarDay, CalendarDayOptions, CalendarDayPart, CalendarDays, CalendarPickerProps, CalendarRange, CalendarReminderData, CalendarViewKind, CalendarWeekday, DayCtx, HeadingCtx,
    WeekdayCtx
  } from "./_internal/calendar";
</script>

<script lang="ts" generics="R extends CalendarReminderData = CalendarReminderData">
  import type { Snippet } from "svelte";
  import CalendarReminder from "./extensions/CalendarReminder.svelte";
  import {
    HOURS, NAV_LABELS, addDays, calendarRange, clockText, dayOptions, dayPanels, firstWeekDay, followHours, headingLabel, headingOrder, headingParts, hourText,
    monthPanels, parseIso, selectedList, shiftMonth, splitReminders, startOfDay, startOfMonth, toIso, weekPanels, weekdayLabels, weekendDays, withMonth, withYear,
    type CalendarDay, type CalendarDayOptions, type CalendarDayPart, type CalendarDays, type CalendarPickerProps, type CalendarRange, type CalendarReminderData,
    type CalendarViewKind, type CalendarWeekday, type HeadingCtx, type TimedReminder, type WeekdayCtx
  } from "./_internal/calendar";
  import { dateFormat } from "./_internal/intl";
  import { CalendarLayout, CalendarNav, CalendarPreset, CalendarTransition } from "./presets.client";
  import { ify, twId, type Content } from "./utils";

  export let selected: string | readonly string[] | undefined = undefined;
  export let locale: string | undefined = undefined;
  export let label: string | undefined = undefined;
  export let preset: CalendarPreset = CalendarPreset.LEFT;
  export let layout: CalendarLayout = CalendarLayout.MONTH;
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
  export let startHour: number = 8;
  export let hourLabel: (hour: number) => string = (hour) => hourText(locale, hour);
  export let onday: ((day: CalendarDay) => void) | undefined = undefined;
  export let onhover: ((day: CalendarDay | undefined) => void) | undefined = undefined;
  export let onview: ((range: CalendarRange) => void) | undefined = undefined;
  export let onreminder: ((reminder: R, day: CalendarDay) => void) | undefined = undefined;
  export let prev: Content = "‹";
  export let next: Content = "›";
  export let today: Content | undefined = undefined;
  export let allDay: Content = "all-day";
  export let heading: Snippet<[HeadingCtx]> | undefined = undefined;
  export let monthPicker: Snippet<[CalendarPickerProps]> | undefined = undefined;
  export let yearPicker: Snippet<[CalendarPickerProps]> | undefined = undefined;
  export let weekday: Snippet<[WeekdayCtx]> | undefined = undefined;
  export let dayHeading: Snippet<[CalendarDay]> | undefined = undefined;
  export let day: Snippet<[CalendarDay]> | undefined = undefined;
  export let dayMini: Snippet<[CalendarDay]> | undefined = undefined;
  export let reminder: Snippet<[R, CalendarDay]> | undefined = undefined;
  export let reminderMini: Snippet<[R, CalendarDay]> | undefined = undefined;

  const titleId = twId("calendar");
  const todayIso = toIso(new Date());
  const scroll: { hours?: number } = {};
  let anchor = startOfDay(parseIso(selectedList(selected)[0] ?? "") ?? new Date());
  let shown = "";

  $: firstSelected = selectedList(selected)[0];
  $: follow(firstSelected);
  $: showMonth = layout === CalendarLayout.MONTH || layout === CalendarLayout.AUTO;
  $: showWeek = layout === CalendarLayout.WEEK || layout === CalendarLayout.AUTO;
  $: showDay = layout === CalendarLayout.DAY || layout === CalendarLayout.AUTO;
  $: firstDay = weekStart ?? firstWeekDay(locale);
  $: weekend = weekendDays(locale);
  $: marks = { selected: selectedList(selected), today: todayIso };
  $: monthList = showMonth ? monthPanels(anchor, firstDay, weekend, marks, outsideDays) : [];
  $: weekList = showWeek ? weekPanels(anchor, firstDay, weekend, marks) : [];
  $: dayList = showDay ? dayPanels(anchor, weekend, marks) : [];
  $: weekdays = weekdayLabels(locale, firstDay, weekend);
  $: order = headingOrder(nav);
  $: weekdayOf = new Map(weekdays.map((item) => [item.dow, item]));
  $: dayColumns = dayList.map((panel) => ({ key: panel.key, offset: panel.offset, days: [panel.day] }));
  $: monthName = dateFormat(locale, { month: "short" });
  $: weekdayName = dateFormat(locale, { weekday: "long" });
  $: fullDate = dateFormat(locale, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  $: optionsOf = (date: CalendarDay) => dayOptions(days, date);
  $: remindersOf = (date: CalendarDay) => splitReminders(dayOptions(days, date)?.reminders);
  $: partsOf = (kind: CalendarViewKind) => headingParts(locale, anchor, kind);
  $: labelOf = (kind: CalendarViewKind) => headingLabel(locale, anchor, kind);
  $: spanOf = (event: TimedReminder<R>) => `${clockText(locale, event.start)} – ${clockText(locale, event.end)}`;
  $: numberClass = (date: CalendarDay) => ify("calendar-date-number", date.today && todayTextClass, dayTextClass?.(date));
  $: weekdayText = (date: CalendarDay) => {
    const ctx = weekdayOf.get(date.weekday);
    return ctx && weekdayTextClass?.(ctx);
  };
  $: announce(calendarRange(anchor, monthList, weekList, dayList, outsideDays));

  function follow(iso: string | undefined) {
    const date = parseIso(iso ?? "");
    if (date != null) setView(date);
  }

  function setView(date: Date) {
    const next = startOfDay(date);
    if (next.getTime() !== anchor.getTime()) anchor = next;
  }

  function announce(range: CalendarRange) {
    const key = range.iso + range.from + range.to;
    if (key === shown) return;
    shown = key;
    onview?.(range);
  }

  function press(date: CalendarDay, options: CalendarDayOptions<R> | undefined) {
    if (options?.onclick) {
      options.onclick();
      return;
    }
    setView(date.date);
    onday?.(date);
  }

  function picker(unit: "month" | "year", text: string): CalendarPickerProps {
    return {
      unit,
      value: unit === "month" ? anchor.getMonth() + 1 : anchor.getFullYear(),
      text,
      locale,
      className: unit === "month" ? ify("calendar-month", monthTextClass) ?? "calendar-month" : "calendar-year",
      onpick: (value) => setView(unit === "month" ? withMonth(anchor, value) : withYear(anchor, value))
    };
  }

  const step: Record<CalendarViewKind, (by: number) => void> = {
    month: (by) => setView(shiftMonth(anchor, by)),
    week: (by) => setView(addDays(anchor, by * 7)),
    day: (by) => setView(addDays(anchor, by))
  };

  function hours(box: HTMLElement) {
    return { destroy: followHours(box, startHour, scroll) };
  }

  function eventStyle(event: TimedReminder<R>) {
    return `--calendar-start: ${event.start}; --calendar-span: ${event.end - event.start}; --calendar-lane: ${event.lane}; --calendar-lanes: ${event.lanes}`;
  }
</script>

<div class={ify("calendar", preset, layout, nav, transition, className)} role={label ? "group" : undefined} aria-label={label}>
  {#snippet content(value: Content)}{#if typeof value === "function"}{@render value()}{:else}{value}{/if}{/snippet}

  {#snippet defaultDay(date: CalendarDay)}
    <span class={numberClass(date)} aria-hidden="true">{date.day}</span>
    {#if date.day === 1}<span class="calendar-date-month" aria-hidden="true">{monthName.format(date.date)}</span>{/if}
    <span class="sr-only">{fullDate.format(date.date)}</span>
  {/snippet}

  {#snippet defaultReminder(item: R, _date: CalendarDay)}<CalendarReminder label={item.label} color={item.color} />{/snippet}

  {#snippet timedReminder(event: TimedReminder<R>, date: CalendarDay)}
    <span class="sr-only">{spanOf(event)}</span>
    {@render (reminder ?? defaultReminder)(event.item, date)}
  {/snippet}

  {#snippet titlePart(part: Intl.DateTimeFormatPart)}
    {#if part.type === "month"}
      {#if monthPicker}{@render monthPicker(picker("month", part.value))}{:else}<span class={ify("calendar-month", monthTextClass)}>{part.value}</span>{/if}
    {:else if part.type === "year"}
      {#if yearPicker}{@render yearPicker(picker("year", part.value))}{:else}<span class="calendar-year">{part.value}</span>{/if}
    {:else if part.type === "day"}<span class="calendar-title-day">{part.value}</span>{:else}{part.value}{/if}
  {/snippet}

  {#snippet bar(kind: CalendarViewKind)}
    <div class={ify("calendar-heading", headingClass)}>
      <span id="{titleId}-{kind}" class="sr-only" aria-live="polite">{labelOf(kind)}</span>
      {#each order as part (part)}
        {#if part === "title"}
          <div class="calendar-title">
            {#if heading}
              {@render heading({ view: startOfMonth(anchor), date: anchor, kind, label: labelOf(kind), setView })}
            {:else}
              <span class="calendar-title-line">{#each partsOf(kind) as piece}{@render titlePart(piece)}{/each}</span>
              {#if kind === "day"}<span class="calendar-title-weekday">{weekdayName.format(anchor)}</span>{/if}
            {/if}
          </div>
        {:else if part === "prev"}
          <button type="button" class="calendar-prev" aria-label={NAV_LABELS[kind][0]} onclick={() => step[kind](-1)}>{@render content(prev)}</button>
        {:else if part === "next"}
          <button type="button" class="calendar-next" aria-label={NAV_LABELS[kind][1]} onclick={() => step[kind](1)}>{@render content(next)}</button>
        {:else if today !== undefined}
          <button type="button" class="calendar-today" onclick={() => setView(new Date())}>{@render content(today)}</button>
        {/if}
      {/each}
    </div>
  {/snippet}

  {#snippet allDayRow(list: { key: string; offset: number; days: CalendarDay[] }[])}
    <div class="calendar-row calendar-allday-row">
      <span class="calendar-gutter">{@render content(allDay)}</span>
      <div class="calendar-periods">
        {#each list as panel (panel.key)}
          <div class="calendar-period calendar-days" data-active={panel.offset === 0 || undefined} style:--calendar-offset={panel.offset} style:--calendar-columns={panel.days.length}>
            {#each panel.days as date (date.iso)}
              <div class={ify("calendar-allday", dayClass?.(date, "allday"))} data-weekend={date.weekend || undefined} data-today={date.today || undefined}>
                {#each remindersOf(date).allDay as item}
                  {#if onreminder}
                    <button type="button" class="calendar-allday-event" onclick={() => onreminder?.(item, date)}>{@render (reminder ?? defaultReminder)(item, date)}</button>
                  {:else}
                    <div class="calendar-allday-event">{@render (reminder ?? defaultReminder)(item, date)}</div>
                  {/if}
                {/each}
              </div>
            {/each}
          </div>
        {/each}
      </div>
    </div>
  {/snippet}

  {#snippet timeGrid(list: { key: string; offset: number; days: CalendarDay[] }[])}
    <div class="calendar-time" use:hours>
      <div class="calendar-time-grid">
        <div class="calendar-hours" aria-hidden="true">
          {#each HOURS as hour (hour)}<span class="calendar-hour" style:--calendar-at={hour}>{hourLabel(hour)}</span>{/each}
        </div>
        <div class="calendar-periods">
          {#each list as panel (panel.key)}
            <div class="calendar-period calendar-days" data-active={panel.offset === 0 || undefined} style:--calendar-offset={panel.offset} style:--calendar-columns={panel.days.length}>
              {#each panel.days as date (date.iso)}
                <div class={ify("calendar-column", dayClass?.(date, "column"))} role="group" aria-label={fullDate.format(date.date)} data-weekend={date.weekend || undefined}
                  data-today={date.today || undefined}>
                  {#each remindersOf(date).timed as event}
                    {#if onreminder}
                      <button type="button" class="calendar-event" style={eventStyle(event)} onclick={() => onreminder?.(event.item, date)}>{@render timedReminder(event, date)}</button>
                    {:else}
                      <div class="calendar-event" style={eventStyle(event)}>{@render timedReminder(event, date)}</div>
                    {/if}
                  {/each}
                </div>
              {/each}
            </div>
          {/each}
        </div>
      </div>
    </div>
  {/snippet}

  {#if showMonth}
    <div class="calendar-month-view">
      {@render bar("month")}
      <div class={ify("calendar-weekdays", weekdayClass)} aria-hidden="true">
        {#each weekdays as dayOfWeek (dayOfWeek.dow)}
          <div class={ify("calendar-weekday", weekdayTextClass?.(dayOfWeek))} data-weekend={dayOfWeek.weekend || undefined}>
            {#if weekday}
              {@render weekday(dayOfWeek)}
            {:else}
              <span class="calendar-weekday-short">{dayOfWeek.label}</span>
              <span class="calendar-weekday-narrow">{dayOfWeek.narrow}</span>
            {/if}
          </div>
        {/each}
      </div>
      <div class="calendar-periods">
        {#each monthList as panel (panel.key)}
          <div class="calendar-period" data-active={panel.offset === 0 || undefined} style:--calendar-offset={panel.offset}>
            <div class={ify("calendar-grid", gridClass)} role="grid" aria-labelledby="{titleId}-month">
              <div class="sr-only" role="row">
                {#each weekdays as dayOfWeek (dayOfWeek.dow)}<span role="columnheader">{dayOfWeek.long}</span>{/each}
              </div>
              {#each panel.weeks as week}
                <div class="calendar-week" role="row">
                  {#each week as date}
                    {#if !outsideDays && !date.inMonth}
                      <div role="gridcell" class={ify("calendar-cell", cellClass, dayClass?.(date, "cell"))} data-outside={true} data-weekend={date.weekend || undefined}></div>
                    {:else}
                      {@const options = optionsOf(date)}
                      <div role="gridcell" class={ify("calendar-cell", cellClass, dayClass?.(date, "cell"))} aria-selected={selected === undefined ? undefined : date.selected}
                        data-outside={!date.inMonth || undefined} data-today={date.today || undefined} data-weekend={date.weekend || undefined} data-selected={date.selected || undefined}>
                        <button type="button" class="calendar-day" aria-current={date.today ? "date" : undefined} onclick={() => press(date, options)}
                          onpointerenter={() => onhover?.(date)} onpointerleave={() => onhover?.(undefined)} onfocus={() => onhover?.(date)} onblur={() => onhover?.(undefined)}>
                          <span class="calendar-date">
                            {#if dayMini}
                              <span class="calendar-date-full">{@render (day ?? defaultDay)(date)}</span>
                              <span class="calendar-date-mini">{@render dayMini(date)}</span>
                            {:else}
                              {@render (day ?? defaultDay)(date)}
                            {/if}
                          </span>
                          {#if options?.reminders?.length}
                            <span class="calendar-reminders">
                              {#if reminderMini}
                                <span class="calendar-reminders-full">{#each options.reminders as item}{@render (reminder ?? defaultReminder)(item, date)}{/each}</span>
                                <span class="calendar-reminders-mini">{#each options.reminders as item}{@render reminderMini(item, date)}{/each}</span>
                              {:else}
                                {#each options.reminders as item}{@render (reminder ?? defaultReminder)(item, date)}{/each}
                              {/if}
                            </span>
                          {/if}
                        </button>
                      </div>
                    {/if}
                  {/each}
                </div>
              {/each}
            </div>
          </div>
        {/each}
      </div>
    </div>
  {/if}

  {#if showWeek}
    <div class="calendar-week-view" role="group" aria-labelledby="{titleId}-week">
      {@render bar("week")}
      <div class="calendar-row calendar-columns-row">
        <span class="calendar-gutter"></span>
        <div class="calendar-periods">
          {#each weekList as panel (panel.key)}
            <div class="calendar-period calendar-days" data-active={panel.offset === 0 || undefined} style:--calendar-offset={panel.offset} style:--calendar-columns={7}>
              {#each panel.days as date (date.iso)}
                <button type="button" class={ify("calendar-column-heading", dayClass?.(date, "heading"))} aria-current={date.today ? "date" : undefined}
                  data-today={date.today || undefined} data-weekend={date.weekend || undefined} data-selected={date.selected || undefined} onclick={() => press(date, optionsOf(date))}
                  onpointerenter={() => onhover?.(date)} onpointerleave={() => onhover?.(undefined)} onfocus={() => onhover?.(date)} onblur={() => onhover?.(undefined)}>
                  {#if dayHeading}
                    {@render dayHeading(date)}
                  {:else}
                    <span class={ify("calendar-column-weekday", weekdayText(date))} aria-hidden="true">{weekdayOf.get(date.weekday)?.label}</span>
                    <span class={ify("calendar-column-narrow", weekdayText(date))} aria-hidden="true">{weekdayOf.get(date.weekday)?.narrow}</span>
                    <span class={numberClass(date)} aria-hidden="true">{date.day}</span>
                    <span class="sr-only">{fullDate.format(date.date)}</span>
                  {/if}
                </button>
              {/each}
            </div>
          {/each}
        </div>
      </div>
      {@render allDayRow(weekList)}
      {@render timeGrid(weekList)}
    </div>
  {/if}

  {#if showDay}
    <div class="calendar-day-view" role="group" aria-labelledby="{titleId}-day">
      {@render bar("day")}
      {@render allDayRow(dayColumns)}
      {@render timeGrid(dayColumns)}
    </div>
  {/if}
</div>

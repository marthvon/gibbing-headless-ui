"use client";

import type { CSSProperties, ReactNode, RefObject } from "react";
import { Fragment, useEffect, useId, useMemo, useRef, useState } from "react";
import CalendarReminder from "./extensions/calendar_reminder";
import {
  HOURS, NAV_LABELS, addDays, calendarRange, clockText, dayOptions, dayPanels, firstWeekDay, followHours, headingLabel, headingOrder, headingParts, hourText,
  monthPanels, parseIso, shiftMonth, splitReminders, startOfDay, startOfMonth, toIso, weekPanels, weekdayLabels, weekendDays, withMonth, withYear,
  type CalendarDay, type CalendarDayOptions, type CalendarDayPart, type CalendarDays, type CalendarPickerProps, type CalendarRange, type CalendarReminderData,
  type CalendarViewKind, type CalendarWeekday, type HeadingCtx, type TimedReminder, type WeekdayCtx
} from "./_internal/calendar";
import { CalendarLayout, CalendarNav, CalendarPreset, CalendarTransition } from "./presets.client";
import { ify } from "./utils";

export type {
  CalendarDay, CalendarDayOptions, CalendarDayPart, CalendarDays, CalendarPickerProps, CalendarRange, CalendarReminderData, CalendarViewKind, CalendarWeekday, DayCtx, HeadingCtx,
  WeekdayCtx
} from "./_internal/calendar";

export type CalendarProps<R extends CalendarReminderData = CalendarReminderData> = {
  selected?: string;
  locale?: string;
  label?: string;
  preset?: CalendarPreset;
  layout?: CalendarLayout;
  nav?: CalendarNav;
  transition?: CalendarTransition;
  weekStart?: CalendarWeekday;
  outsideDays?: boolean;
  className?: string;
  headingClass?: string;
  monthTextClass?: string;
  todayTextClass?: string;
  weekdayClass?: string;
  gridClass?: string;
  cellClass?: string;
  dayClass?: (day: CalendarDay, part: CalendarDayPart) => string | false | null | undefined;
  dayTextClass?: (day: CalendarDay) => string | false | null | undefined;
  weekdayTextClass?: (weekday: WeekdayCtx) => string | false | null | undefined;
  days?: CalendarDays<R>;
  startHour?: number;
  hourLabel?: (hour: number) => string;
  onDay?: (day: CalendarDay) => void;
  onView?: (range: CalendarRange) => void;
  onReminder?: (reminder: R, day: CalendarDay) => void;
  prev?: ReactNode;
  next?: ReactNode;
  today?: ReactNode;
  allDay?: ReactNode;
  heading?: (ctx: HeadingCtx) => ReactNode;
  monthPicker?: (picker: CalendarPickerProps) => ReactNode;
  yearPicker?: (picker: CalendarPickerProps) => ReactNode;
  weekday?: (ctx: WeekdayCtx) => ReactNode;
  dayHeading?: (day: CalendarDay) => ReactNode;
  day?: (day: CalendarDay) => ReactNode;
  dayMini?: (day: CalendarDay) => ReactNode;
  reminder?: (reminder: R, day: CalendarDay) => ReactNode;
  reminderMini?: (reminder: R, day: CalendarDay) => ReactNode;
};

type Columns = { key: string; offset: number; days: CalendarDay[] };

const periodStyle = (offset: number, columns?: number) => ({ "--calendar-offset": offset, "--calendar-columns": columns }) as CSSProperties;
const eventStyle = (event: TimedReminder<CalendarReminderData>) =>
  ({ "--calendar-start": event.start, "--calendar-span": event.end - event.start, "--calendar-lane": event.lane, "--calendar-lanes": event.lanes }) as CSSProperties;

export default function Calendar<R extends CalendarReminderData = CalendarReminderData>({
  selected, locale, label, preset = CalendarPreset.LEFT, layout = CalendarLayout.MONTH, nav = CalendarNav.AFTER, transition = CalendarTransition.SLIDE, weekStart,
  outsideDays = true, className, headingClass, monthTextClass, todayTextClass, weekdayClass, gridClass, cellClass, dayClass, dayTextClass, weekdayTextClass, days,
  startHour = 8, hourLabel = (hour) => hourText(locale, hour), onDay, onView, onReminder, prev = "‹", next = "›", today, allDay = "all-day", heading, monthPicker,
  yearPicker, weekday, dayHeading, day, dayMini, reminder, reminderMini
}: CalendarProps<R>) {
  const titleId = "--tw-calendar-" + useId();
  const todayIso = useMemo(() => toIso(new Date()), []);
  const [anchor, setAnchor] = useState(() => startOfDay(parseIso(selected ?? "") ?? new Date()));
  const showMonth = layout === CalendarLayout.MONTH || layout === CalendarLayout.AUTO;
  const showWeek = layout === CalendarLayout.WEEK || layout === CalendarLayout.AUTO;
  const showDay = layout === CalendarLayout.DAY || layout === CalendarLayout.AUTO;
  const firstDay = useMemo(() => weekStart ?? firstWeekDay(locale), [weekStart, locale]);
  const weekend = useMemo(() => weekendDays(locale), [locale]);
  const monthList = useMemo(
    () => (showMonth ? monthPanels(anchor, firstDay, weekend, selected, todayIso, outsideDays) : []),
    [showMonth, anchor, firstDay, weekend, selected, todayIso, outsideDays]
  );
  const weekList = useMemo(() => (showWeek ? weekPanels(anchor, firstDay, weekend, selected, todayIso) : []), [showWeek, anchor, firstDay, weekend, selected, todayIso]);
  const dayList = useMemo(() => (showDay ? dayPanels(anchor, weekend, selected, todayIso) : []), [showDay, anchor, weekend, selected, todayIso]);
  const dayColumns = useMemo(() => dayList.map((panel) => ({ key: panel.key, offset: panel.offset, days: [panel.day] })), [dayList]);
  const weekdays = useMemo(() => weekdayLabels(locale, firstDay, weekend), [locale, firstDay, weekend]);
  const weekdayOf = useMemo(() => new Map(weekdays.map((item) => [item.dow, item])), [weekdays]);
  const monthName = useMemo(() => new Intl.DateTimeFormat(locale, { month: "short" }), [locale]);
  const weekdayName = useMemo(() => new Intl.DateTimeFormat(locale, { weekday: "long" }), [locale]);
  const fullDate = useMemo(() => new Intl.DateTimeFormat(locale, { weekday: "long", day: "numeric", month: "long", year: "numeric" }), [locale]);
  const range = calendarRange(anchor, monthList, weekList, dayList, outsideDays);
  const announce = useRef(onView);
  const scroll = useRef<{ hours?: number }>({});
  const weekTime = useRef<HTMLDivElement>(null);
  const dayTime = useRef<HTMLDivElement>(null);

  useEffect(() => {
    announce.current = onView;
  });

  useEffect(() => {
    const date = parseIso(selected ?? "");
    if (date != null) setView(date);
  }, [selected]);

  useEffect(() => {
    announce.current?.(range);
  }, [range.iso, range.from, range.to]);

  useEffect(() => (showWeek && weekTime.current ? followHours(weekTime.current, startHour, scroll.current) : undefined), [showWeek]);
  useEffect(() => (showDay && dayTime.current ? followHours(dayTime.current, startHour, scroll.current) : undefined), [showDay]);

  function setView(date: Date) {
    const target = startOfDay(date);
    setAnchor((current) => (current.getTime() === target.getTime() ? current : target));
  }

  function press(date: CalendarDay, options: CalendarDayOptions<R> | undefined) {
    if (options?.onClick) {
      options.onClick();
      return;
    }
    setView(date.date);
    onDay?.(date);
  }

  const step: Record<CalendarViewKind, (by: number) => void> = {
    month: (by) => setAnchor((current) => shiftMonth(current, by)),
    week: (by) => setAnchor((current) => addDays(current, by * 7)),
    day: (by) => setAnchor((current) => addDays(current, by))
  };

  function picker(unit: "month" | "year", text: string): CalendarPickerProps {
    return {
      unit,
      value: unit === "month" ? anchor.getMonth() + 1 : anchor.getFullYear(),
      text,
      locale,
      className: unit === "month" ? ify("calendar-month", monthTextClass) ?? "calendar-month" : "calendar-year",
      onPick: (value) => setAnchor((current) => (unit === "month" ? withMonth(current, value) : withYear(current, value)))
    };
  }

  const numberClass = (date: CalendarDay) => ify("calendar-date-number", date.today && todayTextClass, dayTextClass?.(date));
  const weekdayText = (date: CalendarDay) => {
    const ctx = weekdayOf.get(date.weekday);
    return ctx && weekdayTextClass?.(ctx);
  };

  const drawDay: (date: CalendarDay) => ReactNode = day ?? ((date) => (
    <>
      <span className={numberClass(date)} aria-hidden="true">{date.day}</span>
      {date.day === 1 ? <span className="calendar-date-month" aria-hidden="true">{monthName.format(date.date)}</span> : null}
      <span className="sr-only">{fullDate.format(date.date)}</span>
    </>
  ));
  const drawReminder: (item: R, date: CalendarDay) => ReactNode = reminder ?? ((item) => <CalendarReminder label={item.label} color={item.color} />);

  const titlePart = (part: Intl.DateTimeFormatPart, at: number) => (
    <Fragment key={at}>
      {part.type === "month" ? (monthPicker ? monthPicker(picker("month", part.value)) : <span className={ify("calendar-month", monthTextClass)}>{part.value}</span>)
        : part.type === "year" ? (yearPicker ? yearPicker(picker("year", part.value)) : <span className="calendar-year">{part.value}</span>)
        : part.type === "day" ? <span className="calendar-title-day">{part.value}</span>
        : part.value}
    </Fragment>
  );

  const bar = (kind: CalendarViewKind) => (
    <div className={ify("calendar-heading", headingClass)}>
      <span id={`${titleId}-${kind}`} className="sr-only" aria-live="polite">{headingLabel(locale, anchor, kind)}</span>
      {headingOrder(nav).map((part) =>
        part === "title" ? (
          <div key={part} className="calendar-title">
            {heading ? heading({ view: startOfMonth(anchor), date: anchor, kind, label: headingLabel(locale, anchor, kind), setView }) : (
              <>
                <span className="calendar-title-line">{headingParts(locale, anchor, kind).map(titlePart)}</span>
                {kind === "day" ? <span className="calendar-title-weekday">{weekdayName.format(anchor)}</span> : null}
              </>
            )}
          </div>
        ) : part === "prev" ? (
          <button key={part} type="button" className="calendar-prev" aria-label={NAV_LABELS[kind][0]} onClick={() => step[kind](-1)}>{prev}</button>
        ) : part === "next" ? (
          <button key={part} type="button" className="calendar-next" aria-label={NAV_LABELS[kind][1]} onClick={() => step[kind](1)}>{next}</button>
        ) : today != null && today !== false ? (
          <button key={part} type="button" className="calendar-today" onClick={() => setView(new Date())}>{today}</button>
        ) : null
      )}
    </div>
  );

  const allDayRow = (list: Columns[]) => (
    <div className="calendar-row calendar-allday-row">
      <span className="calendar-gutter">{allDay}</span>
      <div className="calendar-periods">
        {list.map((panel) => (
          <div key={panel.key} className="calendar-period calendar-days" data-active={panel.offset === 0 || undefined} style={periodStyle(panel.offset, panel.days.length)}>
            {panel.days.map((date) => (
              <div key={date.iso} className={ify("calendar-allday", dayClass?.(date, "allday"))} data-weekend={date.weekend || undefined} data-today={date.today || undefined}>
                {splitReminders(dayOptions(days, date)?.reminders).allDay.map((item, at) => onReminder ? (
                  <button key={at} type="button" className="calendar-allday-event" onClick={() => onReminder(item, date)}>{drawReminder(item, date)}</button>
                ) : (
                  <div key={at} className="calendar-allday-event">{drawReminder(item, date)}</div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  const timeGrid = (list: Columns[], box: RefObject<HTMLDivElement>) => (
    <div ref={box} className="calendar-time">
      <div className="calendar-time-grid">
        <div className="calendar-hours" aria-hidden="true">
          {HOURS.map((hour) => <span key={hour} className="calendar-hour" style={{ "--calendar-at": hour } as CSSProperties}>{hourLabel(hour)}</span>)}
        </div>
        <div className="calendar-periods">
          {list.map((panel) => (
            <div key={panel.key} className="calendar-period calendar-days" data-active={panel.offset === 0 || undefined} style={periodStyle(panel.offset, panel.days.length)}>
              {panel.days.map((date) => (
                <div key={date.iso} className={ify("calendar-column", dayClass?.(date, "column"))} role="group" aria-label={fullDate.format(date.date)}
                  data-weekend={date.weekend || undefined} data-today={date.today || undefined}>
                  {splitReminders(dayOptions(days, date)?.reminders).timed.map((event, at) => {
                    const inner = (
                      <>
                        <span className="sr-only">{`${clockText(locale, event.start)} – ${clockText(locale, event.end)}`}</span>
                        {drawReminder(event.item, date)}
                      </>
                    );
                    return onReminder ? (
                      <button key={at} type="button" className="calendar-event" style={eventStyle(event)} onClick={() => onReminder(event.item, date)}>{inner}</button>
                    ) : (
                      <div key={at} className="calendar-event" style={eventStyle(event)}>{inner}</div>
                    );
                  })}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className={ify("calendar", preset, layout, nav, transition, className)} role={label ? "group" : undefined} aria-label={label}>
      {showMonth ? (
        <div className="calendar-month-view">
          {bar("month")}
          <div className={ify("calendar-weekdays", weekdayClass)} aria-hidden="true">
            {weekdays.map((dayOfWeek) => (
              <div key={dayOfWeek.dow} className={ify("calendar-weekday", weekdayTextClass?.(dayOfWeek))} data-weekend={dayOfWeek.weekend || undefined}>
                {weekday ? weekday(dayOfWeek) : (
                  <>
                    <span className="calendar-weekday-short">{dayOfWeek.label}</span>
                    <span className="calendar-weekday-narrow">{dayOfWeek.narrow}</span>
                  </>
                )}
              </div>
            ))}
          </div>
          <div className="calendar-periods">
            {monthList.map((panel) => (
              <div key={panel.key} className="calendar-period" data-active={panel.offset === 0 || undefined} style={periodStyle(panel.offset)}>
                <div className={ify("calendar-grid", gridClass)} role="grid" aria-labelledby={`${titleId}-month`}>
                  <div className="sr-only" role="row">
                    {weekdays.map((dayOfWeek) => <span key={dayOfWeek.dow} role="columnheader">{dayOfWeek.long}</span>)}
                  </div>
                  {panel.weeks.map((week, row) => (
                    <div key={row} className="calendar-week" role="row">
                      {week.map((date, column) => {
                        if (!outsideDays && !date.inMonth) {
                          return <div key={column} role="gridcell" className={ify("calendar-cell", cellClass, dayClass?.(date, "cell"))} data-outside data-weekend={date.weekend || undefined} />;
                        }
                        const options = dayOptions(days, date);
                        const reminders = options?.reminders ?? [];
                        return (
                          <div key={column} role="gridcell" className={ify("calendar-cell", cellClass, dayClass?.(date, "cell"))} aria-selected={selected === undefined ? undefined : date.selected}
                            data-outside={!date.inMonth || undefined} data-today={date.today || undefined} data-weekend={date.weekend || undefined} data-selected={date.selected || undefined}>
                            <button type="button" className="calendar-day" aria-current={date.today ? "date" : undefined} onClick={() => press(date, options)}>
                              <span className="calendar-date">
                                {dayMini ? (
                                  <>
                                    <span className="calendar-date-full">{drawDay(date)}</span>
                                    <span className="calendar-date-mini">{dayMini(date)}</span>
                                  </>
                                ) : drawDay(date)}
                              </span>
                              {reminders.length ? (
                                <span className="calendar-reminders">
                                  {reminderMini ? (
                                    <>
                                      <span className="calendar-reminders-full">{reminders.map((item, at) => <Fragment key={at}>{drawReminder(item, date)}</Fragment>)}</span>
                                      <span className="calendar-reminders-mini">{reminders.map((item, at) => <Fragment key={at}>{reminderMini(item, date)}</Fragment>)}</span>
                                    </>
                                  ) : reminders.map((item, at) => <Fragment key={at}>{drawReminder(item, date)}</Fragment>)}
                                </span>
                              ) : null}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
      {showWeek ? (
        <div className="calendar-week-view" role="group" aria-labelledby={`${titleId}-week`}>
          {bar("week")}
          <div className="calendar-row calendar-columns-row">
            <span className="calendar-gutter"></span>
            <div className="calendar-periods">
              {weekList.map((panel) => (
                <div key={panel.key} className="calendar-period calendar-days" data-active={panel.offset === 0 || undefined} style={periodStyle(panel.offset, 7)}>
                  {panel.days.map((date) => (
                    <button key={date.iso} type="button" className={ify("calendar-column-heading", dayClass?.(date, "heading"))} aria-current={date.today ? "date" : undefined}
                      data-today={date.today || undefined} data-weekend={date.weekend || undefined} data-selected={date.selected || undefined} onClick={() => press(date, dayOptions(days, date))}>
                      {dayHeading ? dayHeading(date) : (
                        <>
                          <span className={ify("calendar-column-weekday", weekdayText(date))} aria-hidden="true">{weekdayOf.get(date.weekday)?.label}</span>
                          <span className={ify("calendar-column-narrow", weekdayText(date))} aria-hidden="true">{weekdayOf.get(date.weekday)?.narrow}</span>
                          <span className={numberClass(date)} aria-hidden="true">{date.day}</span>
                          <span className="sr-only">{fullDate.format(date.date)}</span>
                        </>
                      )}
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
          {allDayRow(weekList)}
          {timeGrid(weekList, weekTime)}
        </div>
      ) : null}
      {showDay ? (
        <div className="calendar-day-view" role="group" aria-labelledby={`${titleId}-day`}>
          {bar("day")}
          {allDayRow(dayColumns)}
          {timeGrid(dayColumns, dayTime)}
        </div>
      ) : null}
    </div>
  );
}

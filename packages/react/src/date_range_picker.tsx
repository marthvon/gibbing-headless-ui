"use client";

import type { KeyboardEvent, ReactNode } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Calendar from "./calendar";
import {
  orderedRange, rangeDayClass, rangeMark, rangeSpan, type CalendarDay, type CalendarDayPart, type CalendarDays, type CalendarPickerProps, type CalendarReminderData,
  type CalendarWeekday, type DateRange, type DateRangeMark, type HeadingCtx, type WeekdayCtx
} from "./_internal/calendar";
import { CalendarNav, CalendarPreset, CalendarTransition } from "./presets.client";
import { ify } from "./utils";

export type {
  CalendarDay, CalendarDayOptions, CalendarDayPart, CalendarDays, CalendarPickerProps, CalendarReminderData, CalendarWeekday, DateRange, DateRangeMark, DayCtx, HeadingCtx,
  WeekdayCtx
} from "./_internal/calendar";

export type DateRangePickerProps<R extends CalendarReminderData = CalendarReminderData> = {
  value?: DateRange;
  label?: string;
  locale?: string;
  preset?: CalendarPreset;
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
  rangeClass?: (day: CalendarDay, mark: DateRangeMark) => string | false | null | undefined;
  days?: CalendarDays<R>;
  onInput?: (range: DateRange) => void;
  onChange?: (range: DateRange) => void;
  prev?: ReactNode;
  next?: ReactNode;
  today?: ReactNode;
  heading?: (ctx: HeadingCtx) => ReactNode;
  monthPicker?: (picker: CalendarPickerProps) => ReactNode;
  yearPicker?: (picker: CalendarPickerProps) => ReactNode;
  weekday?: (ctx: WeekdayCtx) => ReactNode;
  day?: (day: CalendarDay) => ReactNode;
  dayMini?: (day: CalendarDay) => ReactNode;
  reminder?: (reminder: R, day: CalendarDay) => ReactNode;
  reminderMini?: (reminder: R, day: CalendarDay) => ReactNode;
  children?: ReactNode;
};

const EMPTY: DateRange = { from: "", to: "" };

export default function DateRangePicker<R extends CalendarReminderData = CalendarReminderData>({
  value, label, locale, preset = CalendarPreset.LEFT, nav = CalendarNav.AFTER, transition = CalendarTransition.SLIDE, weekStart, outsideDays = true, className,
  headingClass, monthTextClass, todayTextClass, weekdayClass, gridClass, cellClass, dayClass, dayTextClass, weekdayTextClass, rangeClass = rangeDayClass, days, onInput, onChange, prev = "‹", next = "›",
  today, heading, monthPicker, yearPicker, weekday, day, dayMini, reminder, reminderMini, children
}: DateRangePickerProps<R>) {
  const [internal, setInternal] = useState(EMPTY);
  const [start, setStart] = useState("");
  const [hovered, setHovered] = useState<string | undefined>();
  const before = useRef(EMPTY);
  const reported = useRef("");
  const current = value ?? internal;
  const reach = start && (hovered ?? start);
  const span = useMemo(() => rangeSpan(start ? orderedRange(start, reach) : { from: current.from, to: current.to }), [start, reach, current.from, current.to]);
  const chosen = start ? [start] : [current.from, current.to].filter(Boolean);
  const classOf = useCallback(
    (date: CalendarDay, part: CalendarDayPart) => ify(part === "cell" && rangeClass(date, rangeMark(date, span, outsideDays, start !== "")), dayClass?.(date, part)),
    [span, outsideDays, start, rangeClass, dayClass]
  );

  useEffect(() => {
    if (`${value?.from}|${value?.to}` !== reported.current) setStart("");
  }, [value?.from, value?.to]);

  function report(range: DateRange, done: boolean) {
    reported.current = `${range.from}|${range.to}`;
    onInput?.(range);
    if (done) onChange?.(range);
  }

  function pick(date: CalendarDay) {
    if (!start) {
      before.current = current;
      setStart(date.iso);
      report({ from: date.iso, to: "" }, false);
      return;
    }
    const range = orderedRange(start, date.iso);
    setStart("");
    if (value === undefined) setInternal(range);
    report(range, true);
  }

  function pressed(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Escape" || !start) return;
    event.stopPropagation();
    setStart("");
    report(before.current, false);
  }

  return (
    <div className={ify("daterangepicker", className)} onKeyDown={pressed}>
      <Calendar selected={chosen} label={label} locale={locale} preset={preset} nav={nav} transition={transition}
        weekStart={weekStart} outsideDays={outsideDays} headingClass={headingClass} monthTextClass={monthTextClass} todayTextClass={todayTextClass} weekdayClass={weekdayClass}
        gridClass={gridClass} cellClass={cellClass} dayClass={classOf} dayTextClass={dayTextClass} weekdayTextClass={weekdayTextClass} days={days} prev={prev} next={next}
        today={today} heading={heading} monthPicker={monthPicker} yearPicker={yearPicker} weekday={weekday} day={day} dayMini={dayMini} reminder={reminder}
        reminderMini={reminderMini} onDay={pick} onHover={(date) => setHovered(date?.iso)} />
      {children ? <div className="daterangepicker-footer">{children}</div> : undefined}
    </div>
  );
}

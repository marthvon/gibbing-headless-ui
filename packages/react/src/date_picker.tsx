"use client";

import type { ForwardedRef, ReactElement, ReactNode, RefAttributes } from "react";
import { forwardRef, useId, useState } from "react";
import Calendar from "./calendar";
import type {
  CalendarDay, CalendarDayPart, CalendarDays, CalendarPickerProps, CalendarReminderData, CalendarWeekday, HeadingCtx, WeekdayCtx
} from "./_internal/calendar";
import { CalendarNav, CalendarPreset, CalendarTransition } from "./presets.client";
import { ify } from "./utils";

export type {
  CalendarDay, CalendarDayOptions, CalendarDayPart, CalendarDays, CalendarPickerProps, CalendarReminderData, CalendarWeekday, DayCtx, HeadingCtx, WeekdayCtx
} from "./_internal/calendar";

export type DatePickerProps<R extends CalendarReminderData = CalendarReminderData> = {
  value?: string;
  formId?: string;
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
  days?: CalendarDays<R>;
  onInput?: (iso: string) => void;
  onChange?: (iso: string) => void;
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

const DatePicker = forwardRef(function DatePicker<R extends CalendarReminderData = CalendarReminderData>({
  value, formId, label, locale, preset = CalendarPreset.LEFT, nav = CalendarNav.AFTER, transition = CalendarTransition.SLIDE, weekStart, outsideDays = true, className,
  headingClass, monthTextClass, todayTextClass, weekdayClass, gridClass, cellClass, dayClass, dayTextClass, weekdayTextClass, days, onInput, onChange, prev = "‹", next = "›",
  today, heading, monthPicker, yearPicker, weekday, day, dayMini, reminder, reminderMini, children
}: DatePickerProps<R>, ref: ForwardedRef<HTMLInputElement>) {
  const uid = useId();
  const [internalSelected, setInternalSelected] = useState("");
  const selected = value !== undefined ? value : internalSelected;

  function select(date: CalendarDay) {
    if (value === undefined) setInternalSelected(date.iso);
    onInput?.(date.iso);
    onChange?.(date.iso);
  }

  const id = formId ? `${formId}-datepicker-${(label ?? "").toLowerCase().replaceAll(" ", "_")}` : `--tw-datepicker-${uid}`;

  return (
    <div className={ify("datepicker", className)}>
      <input id={id} type="hidden" ref={ref} value={selected} readOnly />
      <Calendar selected={selected} label={label} locale={locale} preset={preset} nav={nav} transition={transition} weekStart={weekStart} outsideDays={outsideDays}
        headingClass={headingClass} monthTextClass={monthTextClass} todayTextClass={todayTextClass} weekdayClass={weekdayClass} gridClass={gridClass} cellClass={cellClass}
        dayClass={dayClass} dayTextClass={dayTextClass} weekdayTextClass={weekdayTextClass} days={days} prev={prev} next={next} today={today} heading={heading} monthPicker={monthPicker} yearPicker={yearPicker} weekday={weekday} day={day} dayMini={dayMini} reminder={reminder} reminderMini={reminderMini} onDay={select} />
      {children ? <div className="datepicker-footer">{children}</div> : undefined}
    </div>
  );
}) as (<R extends CalendarReminderData = CalendarReminderData>(props: DatePickerProps<R> & RefAttributes<HTMLInputElement>) => ReactElement | null) & { displayName?: string };
DatePicker.displayName = "DatePicker";
export default DatePicker;

"use client";

import type { ChangeEvent, FocusEvent, KeyboardEvent, ReactNode, SyntheticEvent } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import DateRangePicker from "./date_range_picker";
import type { DateInput } from "./date_picker_input";
import DropdownB from "./dropdown.b";
import {
  rangeDayClass, type CalendarDay, type CalendarDayPart, type CalendarDays, type CalendarPickerProps, type CalendarReminderData, type CalendarWeekday, type DateRange,
  type DateRangeMark, type HeadingCtx, type WeekdayCtx
} from "./_internal/calendar";
import { completeRange, formatRange, parseRange, rangeGuard } from "./_internal/date_format";
import { CalendarNav, CalendarPreset, CalendarTransition, DropdownBPreset } from "./presets.client";
import { ify } from "./utils";

export type { DateInput } from "./date_picker_input";
export type {
  CalendarDay, CalendarDayOptions, CalendarDayPart, CalendarDays, CalendarPickerProps, CalendarReminderData, CalendarWeekday, DateRange, DateRangeMark, DayCtx, HeadingCtx,
  WeekdayCtx
} from "./_internal/calendar";

export type DateRangePickerInputProps<R extends CalendarReminderData = CalendarReminderData> = {
  value?: DateRange;
  formId?: string;
  label?: string;
  format?: string;
  separator?: string;
  locale?: string;
  className?: string;
  headingClass?: string;
  monthTextClass?: string;
  todayTextClass?: string;
  gridClass?: string;
  cellClass?: string;
  weekdayClass?: string;
  dayClass?: (day: CalendarDay, part: CalendarDayPart) => string | false | null | undefined;
  dayTextClass?: (day: CalendarDay) => string | false | null | undefined;
  weekdayTextClass?: (weekday: WeekdayCtx) => string | false | null | undefined;
  rangeClass?: (day: CalendarDay, mark: DateRangeMark) => string | false | null | undefined;
  pickerClass?: string;
  menuClass?: string;
  preset?: DropdownBPreset;
  calendarPreset?: CalendarPreset;
  nav?: CalendarNav;
  transition?: CalendarTransition;
  weekStart?: CalendarWeekday;
  outsideDays?: boolean;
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
  field: (input: DateInput) => ReactNode;
};

const EMPTY: DateRange = { from: "", to: "" };

export default function DateRangePickerInput<R extends CalendarReminderData = CalendarReminderData>({
  value, formId, label, format = "YYYY-MM-DD", separator = " – ", locale, className, headingClass, monthTextClass, todayTextClass, gridClass, cellClass, weekdayClass,
  dayClass, dayTextClass, weekdayTextClass, rangeClass = rangeDayClass, pickerClass, menuClass, preset = DropdownBPreset.BOTTOM, calendarPreset = CalendarPreset.LEFT,
  nav = CalendarNav.AFTER, transition = CalendarTransition.SLIDE, weekStart, outsideDays = true, days, onInput, onChange, prev = "‹", next = "›", today, heading,
  monthPicker, yearPicker, weekday, day, dayMini, reminder, reminderMini, children, field
}: DateRangePickerInputProps<R>) {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<DateRange>(() => value ?? EMPTY);
  const [draft, setDraft] = useState<DateRange | undefined>();
  const [text, setText] = useState(() => formatRange(value ?? EMPTY, format, separator));
  const guard = useMemo(() => rangeGuard(format, separator), [format, separator]);

  useEffect(() => {
    if (value?.from === undefined || value.to === undefined) return;
    setSelected({ from: value.from, to: value.to });
    setDraft(undefined);
    setText(formatRange(value, format, separator));
  }, [value?.from, value?.to]);

  useEffect(() => setText(formatRange(draft ?? selected, format, separator)), [format, separator]);

  function show(event: SyntheticEvent) {
    const target = event.target;
    if ((target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) && !target.closest(".dropdown-b-menu")) setOpen(true);
  }

  function close() {
    setOpen(false);
    setDraft(undefined);
    setText(formatRange(selected, format, separator));
  }

  function left(event: FocusEvent<HTMLDivElement>) {
    if (!(event.relatedTarget instanceof Node && root.current?.contains(event.relatedTarget))) close();
  }

  function pressed(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Escape" || !open) return;
    event.stopPropagation();
    if (!draft) return close();
    setDraft(undefined);
    setText(formatRange(selected, format, separator));
    onInput?.(selected);
  }

  function commit(range: DateRange) {
    setSelected(range);
    setDraft(undefined);
    setText(formatRange(range, format, separator));
    onInput?.(range);
    onChange?.(range);
  }

  function typed(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const deleting = event.nativeEvent instanceof InputEvent && event.nativeEvent.inputType.startsWith("delete");
    const next = completeRange(event.currentTarget.value, format, separator, !deleting);
    if (event.currentTarget.value !== next) event.currentTarget.value = next;
    setText(next);
  }

  function leave() {
    const shown = formatRange(draft ?? selected, format, separator);
    if (text === shown) return;
    if (text === "") return commit(EMPTY);
    const range = parseRange(text, format, separator);
    if (range) commit(range);
    else setText(shown);
  }

  function picking(range: DateRange) {
    setDraft(range.from && !range.to ? range : undefined);
    setText(formatRange(range, format, separator));
    onInput?.(range);
  }

  function picked(range: DateRange) {
    setSelected(range);
    setDraft(undefined);
    setText(formatRange(range, format, separator));
    onChange?.(range);
    setOpen(false);
  }

  return (
    <div ref={root} onFocus={show} onClick={show} onBlur={left} onKeyDown={pressed}>
      <DropdownB open={open} onToggle={setOpen} preset={preset} label={label} formId={formId} className={className} menuClass={menuClass}
        anchor={(anchor) => field({
          formId, label, value: text, maxLength: format.length * 2 + separator.length, guard, style: anchor.style,
          "aria-haspopup": "dialog", "aria-expanded": anchor.open, "aria-controls": anchor.menuId,
          onChange: typed,
          onBlur: leave
        })}
        menu={() => (
          <DateRangePicker value={draft ?? selected} label={label} locale={locale} preset={calendarPreset} nav={nav} transition={transition}
            weekStart={weekStart} outsideDays={outsideDays} className={ify("daterangepicker-popup", pickerClass)} headingClass={headingClass} monthTextClass={monthTextClass}
            todayTextClass={todayTextClass} gridClass={gridClass} cellClass={cellClass} weekdayClass={weekdayClass} dayClass={dayClass} dayTextClass={dayTextClass}
            weekdayTextClass={weekdayTextClass} rangeClass={rangeClass} days={days} prev={prev} next={next} today={today} heading={heading} monthPicker={monthPicker}
            yearPicker={yearPicker} weekday={weekday} day={day} dayMini={dayMini} reminder={reminder} reminderMini={reminderMini} onInput={picking} onChange={picked}>
            {children}
          </DateRangePicker>
        )} />
    </div>
  );
}

"use client";

import type { ChangeEvent, CSSProperties, FocusEvent, ForwardedRef, KeyboardEvent, ReactElement, ReactNode, RefAttributes, SyntheticEvent } from "react";
import { forwardRef, useEffect, useMemo, useRef, useState } from "react";
import DatePicker from "./date_picker";
import type {
  CalendarDay, CalendarDayPart, CalendarDays, CalendarPickerProps, CalendarReminderData, CalendarWeekday, HeadingCtx, WeekdayCtx
} from "./_internal/calendar";
import DropdownB from "./dropdown.b";
import { completeDate, dateGuard, formatDate, parseDate } from "./_internal/date_format";
import type { TextGuard } from "./_internal/textbox";
import { CalendarNav, CalendarPreset, CalendarTransition, DropdownBPreset } from "./presets.client";
import { ify } from "./utils";

export type DateInput = {
  formId: string | undefined;
  label: string | undefined;
  value: string;
  maxLength: number;
  guard: TextGuard;
  style: CSSProperties;
  "aria-haspopup": "dialog";
  "aria-expanded": boolean;
  "aria-controls": string;
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onBlur: () => void;
};

export type DatePickerInputProps<R extends CalendarReminderData = CalendarReminderData> = {
  value?: string;
  formId?: string;
  label?: string;
  format?: string;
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
  pickerClass?: string;
  menuClass?: string;
  preset?: DropdownBPreset;
  calendarPreset?: CalendarPreset;
  nav?: CalendarNav;
  transition?: CalendarTransition;
  weekStart?: CalendarWeekday;
  outsideDays?: boolean;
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
  field: (input: DateInput) => ReactNode;
};

const DatePickerInput = forwardRef(function DatePickerInput<R extends CalendarReminderData = CalendarReminderData>({
  value, formId, label, format = "YYYY-MM-DD", locale, className, headingClass, monthTextClass, todayTextClass, gridClass, cellClass, weekdayClass, dayClass, dayTextClass,
  weekdayTextClass, pickerClass, menuClass, preset = DropdownBPreset.BOTTOM, calendarPreset = CalendarPreset.LEFT, nav = CalendarNav.AFTER,
  transition = CalendarTransition.SLIDE, weekStart, outsideDays = true, days,
  onInput, onChange, prev = "‹", next = "›", today, heading, monthPicker, yearPicker, weekday, day, dayMini, reminder, reminderMini, children, field
}: DatePickerInputProps<R>, ref: ForwardedRef<HTMLInputElement>) {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(value ?? "");
  const [text, setText] = useState(() => formatDate(selected, format));
  const guard = useMemo(() => dateGuard(format), [format]);

  useEffect(() => {
    if (value !== undefined) setSelected(value);
  }, [value]);

  useEffect(() => setText(formatDate(selected, format)), [selected, format]);

  function show(event: SyntheticEvent) {
    const target = event.target;
    if ((target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) && !target.closest(".dropdown-b-menu")) setOpen(true);
  }

  function left(event: FocusEvent<HTMLDivElement>) {
    if (!(event.relatedTarget instanceof Node && root.current?.contains(event.relatedTarget))) setOpen(false);
  }

  function pressed(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Escape" || !open) return;
    event.stopPropagation();
    setOpen(false);
  }

  function commit(iso: string) {
    setSelected(iso);
    setText(formatDate(iso, format));
    onInput?.(iso);
    onChange?.(iso);
    setOpen(false);
  }

  function typed(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const deleting = event.nativeEvent instanceof InputEvent && event.nativeEvent.inputType.startsWith("delete");
    const next = completeDate(event.currentTarget.value, format, !deleting);
    if (event.currentTarget.value !== next) event.currentTarget.value = next;
    setText(next);
  }

  function leave() {
    if (text === "") return commit("");
    const iso = parseDate(text, format);
    if (iso) commit(iso);
    else setText(formatDate(selected, format));
  }

  return (
    <div ref={root} onFocus={show} onClick={show} onBlur={left} onKeyDown={pressed}>
      <DropdownB open={open} onToggle={setOpen} preset={preset} label={label} formId={formId} className={className} menuClass={menuClass}
        anchor={(anchor) => field({
          formId, label, value: text, maxLength: format.length, guard, style: anchor.style,
          "aria-haspopup": "dialog", "aria-expanded": anchor.open, "aria-controls": anchor.menuId,
          onChange: typed,
          onBlur: leave
        })}
        menu={() => (
          <DatePicker ref={ref} value={selected} formId={formId} label={label} locale={locale} preset={calendarPreset} className={ify("datepicker-popup", pickerClass)}
            nav={nav} transition={transition} weekStart={weekStart} outsideDays={outsideDays} headingClass={headingClass} monthTextClass={monthTextClass}
            todayTextClass={todayTextClass} gridClass={gridClass} cellClass={cellClass} weekdayClass={weekdayClass} dayClass={dayClass} dayTextClass={dayTextClass}
            weekdayTextClass={weekdayTextClass} days={days}
            prev={prev} next={next} today={today} heading={heading} monthPicker={monthPicker} yearPicker={yearPicker} weekday={weekday} day={day} dayMini={dayMini} reminder={reminder} reminderMini={reminderMini}
            onInput={(iso) => { setSelected(iso); onInput?.(iso); }}
            onChange={(iso) => { setSelected(iso); onChange?.(iso); setOpen(false); }}>
            {children}
          </DatePicker>
        )} />
    </div>
  );
}) as (<R extends CalendarReminderData = CalendarReminderData>(props: DatePickerInputProps<R> & RefAttributes<HTMLInputElement>) => ReactElement | null) & { displayName?: string };
DatePickerInput.displayName = "DatePickerInput";
export default DatePickerInput;

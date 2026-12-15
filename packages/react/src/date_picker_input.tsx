"use client";

import type { ChangeEvent, CSSProperties, FocusEvent, ForwardedRef, KeyboardEvent, ReactNode, SyntheticEvent } from "react";
import { forwardRef, useEffect, useMemo, useRef, useState } from "react";
import DatePicker, { type DayCtx, type HeadingCtx, type WeekdayCtx } from "./date_picker";
import DropdownB from "./dropdown.b";
import { completeDate, dateGuard, formatDate, parseDate } from "./_internal/date_format";
import type { TextGuard } from "./_internal/textbox";
import { DropdownBPreset } from "./presets.client";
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

export type DatePickerInputProps = {
  value?: string;
  formId?: string;
  label?: string;
  format?: string;
  locale?: string;
  className?: string;
  headingClass?: string;
  gridClass?: string;
  cellClass?: string;
  weekdayClass?: string;
  pickerClass?: string;
  menuClass?: string;
  preset?: DropdownBPreset;
  onInput?: (iso: string) => void;
  onChange?: (iso: string) => void;
  prev?: ReactNode;
  next?: ReactNode;
  heading?: (ctx: HeadingCtx) => ReactNode;
  weekday?: (ctx: WeekdayCtx) => ReactNode;
  day?: (ctx: DayCtx) => ReactNode;
  dayMini?: (ctx: DayCtx) => ReactNode;
  children?: ReactNode;
  field: (input: DateInput) => ReactNode;
};

const DatePickerInput = forwardRef<HTMLInputElement, DatePickerInputProps>(function DatePickerInput({
  value, formId, label, format = "YYYY-MM-DD", locale, className, headingClass, gridClass, cellClass, weekdayClass,
  pickerClass, menuClass, preset = DropdownBPreset.BOTTOM,
  onInput, onChange, prev, next, heading, weekday, day, dayMini, children, field
}: DatePickerInputProps, ref: ForwardedRef<HTMLInputElement>) {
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
          <DatePicker ref={ref} value={selected} formId={formId} label={label} locale={locale} className={ify("datepicker-popup", pickerClass)}
            headingClass={headingClass} gridClass={gridClass} cellClass={cellClass} weekdayClass={weekdayClass}
            prev={prev} next={next} heading={heading} weekday={weekday} day={day} dayMini={dayMini}
            onInput={(iso) => { setSelected(iso); onInput?.(iso); }}
            onChange={(iso) => { setSelected(iso); onChange?.(iso); setOpen(false); }}>
            {children}
          </DatePicker>
        )} />
    </div>
  );
});
DatePickerInput.displayName = "DatePickerInput";
export default DatePickerInput;

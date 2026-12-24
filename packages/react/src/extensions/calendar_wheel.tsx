"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import DropdownB from "../dropdown.b";
import { TimeWheel } from "../_internal/time_wheel";
import { wheelOptions, type CalendarPickerProps } from "../_internal/calendar";
import { DropdownBPreset } from "../presets.client";
import { ify } from "../utils";

export type { CalendarPickerProps } from "../_internal/calendar";

export type CalendarWheelProps = Omit<CalendarPickerProps, "locale" | "className"> & {
  locale?: string;
  className?: string;
  from?: number;
  to?: number;
  label?: string;
  preset?: DropdownBPreset;
  menuClass?: string;
  wheelClass?: string;
  optionClass?: string;
};

export default function CalendarWheel({
  unit, value, text, onPick, locale, className, from, to, label, preset = DropdownBPreset.BOTTOM, menuClass, wheelClass, optionClass
}: CalendarWheelProps) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState<number | undefined>(undefined);
  const settle = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const latest = useRef({ value, onPick });
  latest.current = { value, onPick };
  const options = useMemo(() => wheelOptions(unit, locale, value, from, to), [unit, locale, value, from, to]);
  const items = useMemo(() => options.map((option) => option.text), [options]);
  const index = options.findIndex((option) => option.value === (pending ?? value));

  useEffect(() => () => clearTimeout(settle.current), []);

  function pick(at: number) {
    const next = options[at]?.value;
    setPending(next);
    clearTimeout(settle.current);
    settle.current = setTimeout(() => {
      setPending(undefined);
      if (next !== undefined && next !== latest.current.value) latest.current.onPick(next);
    }, 150);
  }

  return (
    <DropdownB onToggle={setOpen} preset={preset} className="calendar-wheel" triggerClass={ify("calendar-wheel-trigger", className)} menuClass={ify("calendar-wheel-menu", menuClass)}
      menu={() => (
        <div className="time-wheels">
          <TimeWheel items={items} index={index} label={label ?? (unit === "month" ? "Month" : "Year")} visible={open} wheelClass={wheelClass} optionClass={optionClass} onPick={pick} />
        </div>
      )}>
      {() => text}
    </DropdownB>
  );
}

"use client";

import type { ChangeEvent, CSSProperties, FocusEvent, KeyboardEvent, ReactNode, SyntheticEvent } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import DropdownB from "./dropdown.b";
import type { TextGuard } from "./_internal/textbox";
import {
  completeTime, formatTime, parseTime, readTime, timeGuard, timeLayout, timeLength, timeSteps, unitStep, writeTime, type TimeStep, type TimeUnit
} from "./_internal/time_format";
import { UNIT_LABELS, ZERO, wheelIndex, wheelItems, wheelPick } from "./_internal/time_picker";
import { TimeWheel } from "./_internal/time_wheel";
import { DropdownBPreset } from "./presets.client";

export type { TimeStep, TimeUnit } from "./_internal/time_format";

export type TimeInput = {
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

export type TimePickerBProps = {
  value?: string;
  format?: string;
  minuteStep?: TimeStep;
  secondStep?: TimeStep;
  formId?: string;
  label?: string;
  preset?: DropdownBPreset;
  className?: string;
  menuClass?: string;
  wheelClass?: string;
  optionClass?: string;
  unitLabel?: (unit: TimeUnit) => string;
  onInput?: (time: string) => void;
  onChange?: (time: string) => void;
  field: (input: TimeInput) => ReactNode;
};

export default function TimePickerB({
  value, format = "HH:mm", minuteStep = 1, secondStep = 1, formId, label, preset = DropdownBPreset.BOTTOM, className, menuClass, wheelClass, optionClass,
  unitLabel = (unit) => UNIT_LABELS[unit], onInput, onChange, field
}: TimePickerBProps) {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(value ?? "");
  const [text, setText] = useState(() => formatTime(value ?? "", format));
  const committed = useRef(value ?? "");
  const current = useRef(value ?? "");
  const settle = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const latest = useRef(onChange);
  latest.current = onChange;
  const layout = useMemo(() => timeLayout(format), [format]);
  const steps = useMemo(() => timeSteps(minuteStep, secondStep), [minuteStep, secondStep]);
  const guard = useMemo(() => timeGuard(format, steps), [format, steps]);
  const time = readTime(selected);

  useEffect(() => {
    if (value === undefined) return;
    choose(value);
    committed.current = value;
  }, [value]);

  useEffect(() => setText(formatTime(selected, format)), [selected, format]);
  useEffect(() => () => clearTimeout(settle.current), []);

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

  function choose(next: string) {
    current.current = next;
    setSelected(next);
  }

  function commit(next: string) {
    clearTimeout(settle.current);
    if (next === committed.current) return;
    committed.current = next;
    latest.current?.(next);
  }

  function pick(unit: TimeUnit, index: number) {
    const next = writeTime(wheelPick(unit, index, readTime(current.current) ?? ZERO, layout, unitStep(unit, steps)), format);
    choose(next);
    onInput?.(next);
    clearTimeout(settle.current);
    settle.current = setTimeout(() => commit(next), 150);
  }

  function typed(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const deleting = event.nativeEvent instanceof InputEvent && event.nativeEvent.inputType.startsWith("delete");
    const shown = completeTime(event.currentTarget.value, format, !deleting);
    if (event.currentTarget.value !== shown) event.currentTarget.value = shown;
    setText(shown);
    const next = parseTime(shown, format, steps);
    if (next && next !== current.current) {
      choose(next);
      onInput?.(next);
    }
  }

  function leave() {
    if (text === "") {
      choose("");
      return commit("");
    }
    const next = parseTime(text, format, steps);
    if (next) {
      choose(next);
      commit(next);
    } else setText(formatTime(current.current, format));
  }

  return (
    <div ref={root} onFocus={show} onClick={show} onBlur={left} onKeyDown={pressed}>
      <DropdownB open={open} onToggle={setOpen} preset={preset} label={label} formId={formId} className={className} menuClass={menuClass}
        anchor={(anchor) => field({
          formId, label, value: text, maxLength: timeLength(format), guard, style: anchor.style,
          "aria-haspopup": "dialog", "aria-expanded": anchor.open, "aria-controls": anchor.menuId,
          onChange: typed, onBlur: leave
        })}
        menu={() => (
          <div className="time-wheels">
            {layout.units.map((unit) => (
              <TimeWheel key={unit} items={wheelItems(unit, layout, unitStep(unit, steps))} index={wheelIndex(unit, time, layout, unitStep(unit, steps))}
                label={unitLabel(unit)} visible={open} wheelClass={wheelClass} optionClass={optionClass} onPick={(index) => pick(unit, index)} />
            ))}
          </div>
        )} />
    </div>
  );
}

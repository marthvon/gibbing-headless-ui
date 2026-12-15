"use client";

import type { KeyboardEvent, PointerEvent } from "react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { readTime, timeLayout, timeSteps, unitStep, writeTime, type TimeParts, type TimeStep, type TimeUnit } from "./_internal/time_format";
import {
  UNIT_LABELS, ZERO, clockHand, clockMarkActive, clockMarks, clockPick, clockStep, clockText, clockTicks, clockValue, dialUnits, markGap, withMeridiem,
  type DialUnit
} from "./_internal/time_picker";
import { ify } from "./utils";

export type { TimeStep, TimeUnit } from "./_internal/time_format";

export type TimePickerAProps = {
  value?: string;
  format?: string;
  minuteStep?: TimeStep;
  secondStep?: TimeStep;
  label?: string;
  formId?: string;
  className?: string;
  headClass?: string;
  faceClass?: string;
  unitLabel?: (unit: TimeUnit) => string;
  onInput?: (time: string) => void;
  onChange?: (time: string) => void;
};

export default function TimePickerA({
  value, format = "HH:mm", minuteStep = 1, secondStep = 1, label, formId, className, headClass, faceClass, unitLabel = (unit) => UNIT_LABELS[unit],
  onInput, onChange
}: TimePickerAProps) {
  const id = (formId ? `${formId}-` : "--tw-time-picker-") + useId();
  const face = useRef<SVGSVGElement>(null);
  const dragging = useRef(false);
  const [time, setTime] = useState<TimeParts>(() => readTime(value ?? "") ?? ZERO);
  const [picked, setPicked] = useState(!!value);
  const layout = useMemo(() => timeLayout(format), [format]);
  const dials = useMemo(() => dialUnits(layout), [layout]);
  const [chosen, setChosen] = useState<DialUnit>("hour");
  const unit = dials.includes(chosen) ? chosen : dials[0];
  const twelve = layout.twelve;
  const step = unitStep(unit, timeSteps(minuteStep, secondStep));
  const marks = clockMarks(unit, twelve, step);
  const ticks = clockTicks(unit, step);
  const hand = clockHand(unit, time, twelve);
  const tip = { x: hand.radius * Math.sin((hand.angle * Math.PI) / 180), y: -hand.radius * Math.cos((hand.angle * Math.PI) / 180) };

  useEffect(() => {
    if (value === undefined) return;
    setTime(readTime(value) ?? ZERO);
    setPicked(value !== "");
  }, [value]);

  function set(next: TimeParts, done: boolean) {
    setTime(next);
    setPicked(true);
    const text = writeTime(next, format);
    onInput?.(text);
    if (done) onChange?.(text);
  }

  function aim(event: PointerEvent<SVGSVGElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * 200 - 100;
    const y = ((event.clientY - box.top) / box.height) * 200 - 100;
    return clockPick(unit, x, y, time, twelve, step);
  }

  function pressed(event: PointerEvent<SVGSVGElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragging.current = true;
    set(aim(event), false);
  }

  function moved(event: PointerEvent<SVGSVGElement>) {
    if (dragging.current) set(aim(event), false);
  }

  function released(event: PointerEvent<SVGSVGElement>) {
    if (!dragging.current) return;
    dragging.current = false;
    set(aim(event), true);
    const next = dials[dials.indexOf(unit) + 1];
    if (next) setChosen(next);
  }

  function keyed(event: KeyboardEvent<SVGSVGElement>) {
    const big = unit === "hour" ? 5 : markGap(step);
    const delta = event.key === "ArrowUp" || event.key === "ArrowRight" ? step
      : event.key === "ArrowDown" || event.key === "ArrowLeft" ? -step
      : event.key === "PageUp" ? big
      : event.key === "PageDown" ? -big
      : 0;
    if (delta) {
      event.preventDefault();
      set(clockStep(unit, time, delta, step), true);
    } else if (event.key === "Enter") {
      event.preventDefault();
      setChosen(dials[(dials.indexOf(unit) + 1) % dials.length]);
    }
  }

  return (
    <div className={ify("time-picker-a", className)} role="group" aria-label={label}>
      <div className={ify("time-picker-a-head", headClass)}>
        {dials.map((dial, at) => (
          <span key={dial} className="contents">
            {at > 0 ? <span aria-hidden="true">:</span> : null}
            <button type="button" className="time-picker-a-segment" aria-pressed={dial === unit} aria-label={unitLabel(dial)} onClick={() => setChosen(dial)}>
              {picked ? clockText(dial, time, twelve) : "--"}
            </button>
          </span>
        ))}
        {twelve ? (
          <div className="time-picker-a-meridiem" role="radiogroup" aria-label={unitLabel("meridiem")}>
            <button type="button" role="radio" aria-checked={picked && time.hour < 12} onClick={() => set(withMeridiem(time, false), true)}>{layout.upper ? "AM" : "am"}</button>
            <button type="button" role="radio" aria-checked={picked && time.hour >= 12} onClick={() => set(withMeridiem(time, true), true)}>{layout.upper ? "PM" : "pm"}</button>
          </div>
        ) : null}
      </div>
      <svg ref={face} viewBox="-100 -100 200 200" className={ify("time-face", faceClass)} role="slider" tabIndex={0} id={`${id}-${unit}`}
        aria-label={unitLabel(unit)} aria-valuemin={0} aria-valuemax={unit === "hour" ? 23 : 60 - step} aria-valuenow={clockValue(unit, time)}
        aria-valuetext={clockText(unit, time, twelve)} data-unit={unit}
        onPointerDown={pressed} onPointerMove={moved} onPointerUp={released} onPointerCancel={() => (dragging.current = false)} onKeyDown={keyed}>
        <circle r="96" className="time-face-dial" />
        {picked ? (
          <>
            <line x1="0" y1="0" x2={tip.x} y2={tip.y} className="time-face-hand" />
            <circle cx={tip.x} cy={tip.y} r="14" className="time-face-knob" />
          </>
        ) : null}
        <circle r="2.5" className="time-face-pivot" />
        {ticks.map((tick) => (
          <circle key={tick.value} cx={tick.x} cy={tick.y} r="2" className="time-face-tick"
            data-active={(picked && tick.value === clockValue(unit, time)) || undefined} />
        ))}
        {marks.map((mark) => (
          <text key={mark.text} x={mark.x} y={mark.y} className={mark.inner ? "time-face-number time-face-inner" : "time-face-number"}
            data-active={(picked && clockMarkActive(unit, mark, time, twelve)) || undefined}>{mark.text}</text>
        ))}
      </svg>
    </div>
  );
}

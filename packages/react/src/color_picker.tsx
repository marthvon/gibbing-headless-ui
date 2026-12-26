"use client";

import type { ChangeEvent, CSSProperties, FocusEvent, KeyboardEvent, PointerEvent, ReactNode } from "react";
import { useId, useRef, useState } from "react";
import Slider from "./slider";
import { BLACK, follow, hsvaToRgba, padKey, padPoint, padText as describePad, rgbaToHex, sameColor, type Hsva } from "./_internal/color";
import { ify } from "./utils";

export type ColorInput = {
  label: string;
  value: string;
  maxLength: number;
  autoComplete: "off";
  spellCheck: false;
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onBlur: (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
};

export type ColorPickerProps = {
  label: string;
  value: string;
  alpha?: boolean;
  swatches?: readonly string[];
  name?: string;
  formId?: string;
  className?: string;
  padLabel?: string;
  hueLabel?: string;
  alphaLabel?: string;
  fieldLabel?: string;
  padText?: (saturation: number, brightness: number) => string;
  field?: (input: ColorInput) => ReactNode;
  onChange?: (value: string) => void;
};

const degrees = (n: number) => `${Math.round(n)}°`;
const percent = (n: number) => `${Math.round(n)}%`;

export default function ColorPicker({
  label, value, alpha = false, swatches, name, formId, className, padLabel = "Saturation and brightness", hueLabel = "Hue",
  alphaLabel = "Opacity", fieldLabel = "Hex", padText = describePad, field, onChange
}: ColorPickerProps) {
  const generated = "--tw-color-picker-" + useId();
  const id = formId ?? generated;
  const pad = useRef<HTMLDivElement>(null);
  const [kept, setKept] = useState(() => follow(BLACK, value, alpha));
  const [draft, setDraft] = useState<string | null>(null);
  const hsva = follow(kept, value, alpha);
  if (hsva !== kept) setKept(hsva);
  const rgba = hsvaToRgba(hsva);
  const hex = rgbaToHex(rgba, alpha);
  const solid = rgbaToHex(rgba, false);

  function change(next: Hsva) {
    setKept(next);
    const text = rgbaToHex(hsvaToRgba(next), alpha);
    if (text !== value) onChange?.(text);
  }

  function pressed(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.querySelector<HTMLElement>("[role=slider]")?.focus();
    change(padPoint(hsva, event.currentTarget.getBoundingClientRect(), event.clientX, event.clientY));
  }

  function dragged(event: PointerEvent<HTMLDivElement>) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) change(padPoint(hsva, event.currentTarget.getBoundingClientRect(), event.clientX, event.clientY));
  }

  function stepped(event: KeyboardEvent<HTMLDivElement>) {
    const next = padKey(hsva, event.key, event.shiftKey);
    if (!next) return;
    event.preventDefault();
    change(next);
  }

  const input: ColorInput = {
    label: fieldLabel, value: draft ?? hex, maxLength: alpha ? 9 : 7, autoComplete: "off", spellCheck: false,
    onChange: (event) => {
      setDraft(event.target.value);
      const next = follow(hsva, event.target.value, alpha);
      if (next !== hsva) change(next);
    },
    onBlur: () => setDraft(null),
  };

  return (
    <div className={ify("color-picker", className)} role="group" aria-label={label}
      style={{ "--color-picker-hue": `hsl(${hsva.h} 100% 50%)`, "--color-picker-solid": solid, "--color-picker-color": hex } as CSSProperties}>
      <div ref={pad} className="color-picker-pad" onPointerDown={pressed} onPointerMove={dragged}>
        <div className="color-picker-pad-thumb" role="slider" tabIndex={0} aria-label={padLabel} aria-valuemin={0} aria-valuemax={100}
          aria-valuenow={Math.round(hsva.s * 100)} aria-valuetext={padText(hsva.s, hsva.v)}
          style={{ left: `${hsva.s * 100}%`, top: `${(1 - hsva.v) * 100}%` }} onKeyDown={stepped}></div>
      </div>
      <div className="color-picker-row">
        <span className="color-picker-preview" aria-hidden="true"></span>
        <div className="color-picker-sliders">
          <div className="color-picker-hue">
            <Slider label={hueLabel} formId={id} max={360} value={hsva.h} labelParse={degrees}
              onInput={(event) => change({ ...hsva, h: Number(event.currentTarget.value) })} />
          </div>
          {alpha ? (
            <div className="color-picker-alpha">
              <Slider label={alphaLabel} formId={id} max={100} value={Math.round(hsva.a * 100)} labelParse={percent}
                onInput={(event) => change({ ...hsva, a: Number(event.currentTarget.value) / 100 })} />
            </div>
          ) : null}
        </div>
      </div>
      {swatches?.length ? (
        <div className="color-picker-swatches">
          {swatches.map((swatch) => (
            <button key={swatch} type="button" className="color-picker-swatch" style={{ "--color-picker-swatch": swatch } as CSSProperties} aria-label={swatch}
              aria-pressed={sameColor(swatch, hex, alpha)} onClick={() => change(follow(hsva, swatch, alpha))}></button>
          ))}
        </div>
      ) : null}
      {field?.(input)}
      {name ? <input type="hidden" name={name} value={hex} /> : null}
    </div>
  );
}

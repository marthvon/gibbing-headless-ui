"use client";

import type { CSSProperties, ReactNode } from "react";
import { useId, useState } from "react";
import { radioName, type RadioOption } from "./_internal/radio_group";
import { RadioFrame, RadioLayout, RadioPreset } from "./presets.client";
import { ify } from "./utils";

export type { RadioOption } from "./_internal/radio_group";

export type RadioGroupProps = {
  label: string;
  options: readonly RadioOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  name?: string;
  formId?: string;
  preset?: RadioPreset;
  layout?: RadioLayout;
  frame?: RadioFrame;
  labelled?: boolean;
  error?: string | null;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  groupClass?: string;
  optionClass?: string;
  caption?: (label: string, id: string) => ReactNode;
  indicator?: (option: RadioOption, checked: boolean) => ReactNode;
  text?: (option: RadioOption, checked: boolean) => ReactNode;
  message?: (error: string, id: string) => ReactNode;
};

export default function RadioGroup({
  label, options, value, defaultValue = "", onChange, name, formId, preset = RadioPreset.DOT, layout = RadioLayout.COLUMN,
  frame = RadioFrame.PLAIN, labelled = true, error, disabled = false, required = false, className, groupClass, optionClass,
  caption, indicator, text, message
}: RadioGroupProps) {
  const group = `${formId ?? "radio-group"}-${useId()}`;
  const captionId = `${group}-label`;
  const messageId = `${group}-message`;
  const [own, setOwn] = useState(defaultValue);
  const current = value ?? own;

  return (
    <div className={ify("field", className)}>
      {labelled ? (caption ? caption(label, captionId) : <span id={captionId} className="radio-caption">{label}</span>) : null}
      <div
        role="radiogroup"
        aria-label={labelled ? undefined : label}
        aria-labelledby={labelled ? captionId : undefined}
        aria-describedby={error ? messageId : undefined}
        aria-invalid={error ? true : undefined}
        aria-required={required || undefined}
        className={ify("radio-group", layout, frame, preset, groupClass)}
        style={{ "--radio-count": options.length, "--radio-half": Math.ceil(options.length / 2) } as CSSProperties}
      >
        {options.map((option) => {
          const checked = option.value === current;
          return (
            <label key={option.value} className={ify("radio-option", optionClass)}>
              <input
                type="radio"
                className="sr-only"
                name={name ?? group}
                value={option.value}
                checked={checked}
                disabled={disabled || option.disabled}
                required={required}
                aria-label={radioName(option)}
                onChange={() => {
                  setOwn(option.value);
                  onChange?.(option.value);
                }}
              />
              {indicator ? indicator(option, checked) : <span className="radio-mark" aria-hidden="true">{option.mark}</span>}
              {text ? text(option, checked) : option.label ? <span className="radio-text">{option.label}</span> : null}
            </label>
          );
        })}
      </div>
      {error ? (message ? message(error, messageId) : <p id={messageId} className="field-error">{error}</p>) : null}
    </div>
  );
}

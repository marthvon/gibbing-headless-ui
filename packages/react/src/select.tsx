"use client";

import type { CSSProperties, ReactNode } from "react";
import DropdownB from "./dropdown.b";
import { selectChevron, selectMenu, selectTrigger, type SelectOption } from "./_internal/select";
import { DropdownBPreset } from "./presets.client";
import { ify, type Content } from "./utils";

export type { SelectOption } from "./_internal/select";

export type SelectProps = {
  label: string;
  options: readonly SelectOption[];
  value?: string;
  values?: readonly string[];
  multiple?: boolean;
  summary?: string;
  placeholder?: string;
  clearable?: boolean;
  labelled?: boolean;
  error?: string | null;
  formId?: string;
  preset?: DropdownBPreset;
  style?: CSSProperties;
  className?: string;
  triggerClass?: string;
  menuClass?: string;
  optionClass?: string;
  caption?: (label: string) => ReactNode;
  trigger?: (selected: SelectOption | undefined, shown: string) => ReactNode;
  option?: (option: SelectOption) => ReactNode;
  tick?: Content<[selected: boolean]>;
  chevron?: Content;
  message?: (error: string) => ReactNode;
  onChange?: (value: string) => void;
  onToggle?: (value: string) => void;
};

export default function Select({
  label, options, value = "", values = [], multiple = false, summary = "", placeholder = "—", clearable = false,
  labelled = true, error, formId, preset = DropdownBPreset.BOTTOM, style, className,
  triggerClass, menuClass, optionClass, caption, trigger, option, tick, chevron, message, onChange, onToggle
}: SelectProps) {
  const selected = multiple ? undefined : options.find((choice) => choice.value === value);
  const shown = multiple ? summary : (selected?.label ?? placeholder);

  function pick(next: string, close: () => void) {
    if (multiple) {
      onToggle?.(next);
      return;
    }
    onChange?.(next);
    close();
  }

  return (
    <div className={ify("field", className)} style={style}>
      {labelled ? (caption ? caption(label) : <span className="field-label">{label}</span>) : null}
      <DropdownB
        preset={preset}
        label={label}
        formId={formId}
        stretch
        className="select-dropdown"
        triggerClass="select-button"
        menuClass={ify("select-menu", menuClass)}
        menu={(close) => selectMenu({ options, values, multiple, clearable, placeholder, optionClass, option, tick, pick: (next) => pick(next, close) })}
      >
        {() => (
          <span className={ify("field-box select-trigger", error && "field-invalid", triggerClass)}>
            {trigger ? trigger(selected, shown) : selectTrigger(selected, shown, option)}
            {selectChevron(chevron)}
          </span>
        )}
      </DropdownB>
      {labelled && error ? (message ? message(error) : <span className="field-error">{error}</span>) : null}
    </div>
  );
}

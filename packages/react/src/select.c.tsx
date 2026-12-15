"use client";

import type { CSSProperties, ReactNode } from "react";
import { useId } from "react";
import DropdownB from "./dropdown.b";
import { selectChevron, selectMenu, selectTrigger, type SelectOption } from "./_internal/select";
import { DropdownBPreset } from "./presets.client";
import { ify, type Content } from "./utils";

export type { SelectOption } from "./_internal/select";

export type SelectCProps = {
  label: string;
  options: readonly SelectOption[];
  value?: string;
  values?: readonly string[];
  multiple?: boolean;
  summary?: string;
  placeholder?: string;
  clearable?: boolean;
  error?: string | null;
  formId?: string;
  preset?: DropdownBPreset;
  style?: CSSProperties;
  className?: string;
  boxClass?: string;
  menuClass?: string;
  optionClass?: string;
  caption?: (label: string) => ReactNode;
  message?: (error: string | undefined, id: string) => ReactNode;
  trigger?: (selected: SelectOption | undefined, shown: string) => ReactNode;
  option?: (option: SelectOption) => ReactNode;
  tick?: Content<[selected: boolean]>;
  chevron?: Content;
  onChange?: (value: string) => void;
  onToggle?: (value: string) => void;
};

export default function SelectC({
  label, options, value = "", values = [], multiple = false, summary = "", placeholder = "—", clearable = false, error,
  formId, preset = DropdownBPreset.BOTTOM, style, className, boxClass, menuClass, optionClass, caption, message, trigger, option, tick, chevron, onChange, onToggle
}: SelectCProps) {
  const messageId = `--tw-select-${useId()}-message`;
  const selected = multiple ? undefined : options.find((choice) => choice.value === value);
  const empty = multiple ? values.length === 0 : !selected;
  const shown = multiple ? (summary || placeholder) : (selected?.label ?? placeholder);

  function pick(next: string, close: () => void) {
    if (multiple) {
      onToggle?.(next);
      return;
    }
    onChange?.(next);
    close();
  }

  const dropdown = (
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
        <span className={ify("select-trigger select-b-box", boxClass)} data-empty={empty || undefined} data-invalid={error ? true : undefined}>
          {trigger ? trigger(selected, shown) : selectTrigger(selected, shown, option)}
          {selectChevron(chevron)}
        </span>
      )}
    </DropdownB>
  );

  return (
    <div className={ify("select-b", className)} style={style}>
      <div className="select-b-frame">
        {dropdown}
        {caption ? caption(label) : <span className="select-b-label">{label}</span>}
      </div>
      {message ? message(error ?? undefined, messageId) : <p id={messageId} aria-live="polite" className="select-b-message">{error || "ㅤ"}</p>}
    </div>
  );
}

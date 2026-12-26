"use client";

import type { KeyboardEvent, ReactNode } from "react";
import { Fragment, useRef } from "react";
import Combobox, { type ComboInput } from "./combobox";
import { fieldOf, isField, type ComboOption, type ComboSource } from "./_internal/combobox";
import { DropdownBPreset } from "./presets.client";
import { ify } from "./utils";

export type { ComboInput, ComboOption, ComboSource } from "./combobox";

export type MultiSelectProps<T extends ComboOption> = {
  label: string;
  options: ComboSource<T>;
  value?: readonly T[];
  name?: string;
  formId?: string;
  preset?: DropdownBPreset;
  delay?: number;
  minLength?: number;
  className?: string;
  listClass?: string;
  optionClass?: string;
  field: (input: ComboInput) => ReactNode;
  chip?: (option: T, remove: () => void) => ReactNode;
  option?: (option: T, active: boolean) => ReactNode;
  loading?: ReactNode;
  empty?: (query: string) => ReactNode;
  failure?: (error: unknown, retry: () => void) => ReactNode;
  onChange?: (value: T[]) => void;
};

const NONE: readonly never[] = [];

function defaultChip(option: ComboOption, remove: () => void) {
  return (
    <span className="multiselect-chip">
      <span className="multiselect-chip-label">{option.label}</span>
      <button type="button" className="multiselect-chip-remove" aria-label={`Remove ${option.label}`} onClick={remove}>
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" /></svg>
      </button>
    </span>
  );
}

export default function MultiSelect<T extends ComboOption>({
  label, options, value = NONE, name, formId, preset = DropdownBPreset.BOTTOM, delay = 250, minLength = 0, className, listClass, optionClass,
  field, chip, option, loading, empty, failure, onChange
}: MultiSelectProps<T>) {
  const root = useRef<HTMLDivElement>(null);

  function toggle(picked: string, choice: T) {
    onChange?.(value.some((item) => item.value === picked) ? value.filter((item) => item.value !== picked) : [...value, choice]);
  }

  function remove(item: T) {
    onChange?.(value.filter((entry) => entry.value !== item.value));
    fieldOf(root.current)?.focus();
  }

  function pressed(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Backspace" || !value.length || !isField(event.target) || event.target.value) return;
    onChange?.(value.slice(0, -1));
  }

  const lead = value.length
    ? value.map((item) => <Fragment key={item.value}>{(chip ?? defaultChip)(item, () => remove(item))}</Fragment>)
    : undefined;

  return (
    <div ref={root} className={ify("multiselect", className)} onKeyDown={pressed}>
      <Combobox label={label} options={options} value={value.map((item) => item.value)} formId={formId} preset={preset} delay={delay} minLength={minLength}
        listClass={listClass} optionClass={optionClass} field={field} lead={lead} option={option} loading={loading} empty={empty} failure={failure} onChange={toggle} />
      {name ? value.map((item) => <input key={item.value} type="hidden" name={name} value={item.value} />) : null}
    </div>
  );
}

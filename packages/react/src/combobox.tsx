"use client";

import type { CSSProperties, FocusEvent, FormEvent, KeyboardEvent, ReactNode } from "react";
import { useEffect, useId, useRef, useState } from "react";
import DropdownB from "./dropdown.b";
import Spinner from "./spinner";
import { Lookup, fieldOf, fillField, type ComboOption, type ComboSource, type ComboState } from "./_internal/combobox";
import { DropdownBPreset } from "./presets.client";
import { ify } from "./utils";

export type { ComboOption, ComboSource } from "./_internal/combobox";
export type ComboInput = {
  label: string;
  formId: string | undefined;
  role: "combobox";
  autoComplete: "off";
  "aria-autocomplete": "list";
  "aria-expanded": boolean;
  "aria-controls": string;
  "aria-activedescendant": string | undefined;
  style: CSSProperties;
};

export type ComboboxProps<T extends ComboOption> = {
  label: string;
  options: ComboSource<T>;
  value?: string;
  formId?: string;
  preset?: DropdownBPreset;
  delay?: number;
  minLength?: number;
  className?: string;
  listClass?: string;
  optionClass?: string;
  field: (input: ComboInput) => ReactNode;
  option?: (option: T, active: boolean) => ReactNode;
  loading?: ReactNode;
  empty?: (query: string) => ReactNode;
  failure?: (error: unknown, retry: () => void) => ReactNode;
  onChange?: (value: string, option: T) => void;
};

export default function Combobox<T extends ComboOption>({
  label, options, value = "", formId, preset = DropdownBPreset.BOTTOM, delay = 250, minLength = 0, className, listClass, optionClass,
  field, option, loading, empty, failure, onChange
}: ComboboxProps<T>) {
  const listId = (formId ? `${formId}-` : "--tw-combobox-") + useId();
  const root = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<ComboState<T>>({ status: "idle", results: [] });
  const lookup = useRef<Lookup<T>>();
  lookup.current ??= new Lookup<T>(setState);
  const query = useRef("");
  const settling = useRef(false);
  const [focused, setFocused] = useState(false);
  const [active, setActive] = useState(-1);
  const open = focused && state.status !== "idle";
  const at = Math.min(active, state.results.length - 1);

  useEffect(() => () => lookup.current?.stop(), []);
  useEffect(() => {
    if (at >= 0) root.current?.querySelector("[data-active]")?.scrollIntoView({ block: "nearest" });
  }, [at]);

  function search() {
    if (query.current.length < minLength) lookup.current?.clear();
    else lookup.current?.run(options, query.current, delay);
  }

  function typed(event: FormEvent<HTMLDivElement>) {
    const target = event.target;
    if (settling.current || !(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return;
    query.current = target.value;
    setActive(-1);
    search();
  }

  function entered() {
    if (focused) return;
    setFocused(true);
    query.current = fieldOf(root.current)?.value ?? "";
    search();
  }

  function left(event: FocusEvent<HTMLDivElement>) {
    if (event.relatedTarget instanceof Node && root.current?.contains(event.relatedTarget)) return;
    setFocused(false);
    setActive(-1);
    lookup.current?.stop();
  }

  function dismiss() {
    setActive(-1);
    lookup.current?.clear();
  }

  function pick(choice: T) {
    onChange?.(choice.value, choice);
    query.current = choice.label;
    settling.current = true;
    fillField(fieldOf(root.current), choice.label);
    settling.current = false;
    setActive(-1);
    lookup.current?.clear();
  }

  function pressed(event: KeyboardEvent<HTMLDivElement>) {
    const count = state.results.length;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        setFocused(true);
        search();
        return;
      }
      if (count === 0) return;
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive(at < 0 ? (step > 0 ? 0 : count - 1) : (at + step + count) % count);
    } else if (event.key === "Enter" && open && at >= 0 && state.results[at]) {
      event.preventDefault();
      pick(state.results[at]);
    } else if (event.key === "Escape" && open) {
      event.stopPropagation();
      dismiss();
    }
  }

  return (
    <div ref={root} className={ify("combobox", className)} onFocus={entered} onBlur={left} onInput={typed} onKeyDown={pressed}>
      <DropdownB open={open} onToggle={(shown) => shown || dismiss()} preset={preset} label={label} formId={formId} stretch menuClass={ify("combobox-list", listClass)}
        anchor={(anchor) => field({
          label,
          formId,
          role: "combobox",
          autoComplete: "off",
          "aria-autocomplete": "list",
          "aria-expanded": open,
          "aria-controls": listId,
          "aria-activedescendant": open && at >= 0 ? `${listId}-${at}` : undefined,
          style: anchor.style,
        })}
        menu={() => (
          <>
            <ul id={listId} role="listbox" aria-label={label}>
              {state.results.map((choice, index) => (
                <li key={choice.value} id={`${listId}-${index}`} role="option" aria-selected={choice.value === value} data-active={index === at || undefined}
                  className={ify("combobox-option", optionClass)} onClick={() => pick(choice)}>
                  {option ? option(choice, index === at) : choice.label}
                </li>
              ))}
            </ul>
            {state.status === "loading"
              ? loading ?? <p className="combobox-status" role="status">Loading <Spinner className="combobox-spinner" /></p>
              : state.status === "failed"
                ? failure ? failure(state.error, search) : <p className="combobox-status combobox-failure" role="alert">{state.error instanceof Error ? state.error.message : "Results could not be loaded."}</p>
                : state.status === "ready" && state.results.length === 0
                  ? empty ? empty(query.current) : <p className="combobox-status">No matches</p>
                  : null}
          </>
        )} />
    </div>
  );
}

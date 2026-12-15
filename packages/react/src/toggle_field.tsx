"use client";

import type { FormEventHandler, ReactNode } from "react";
import { useId, useState } from "react";
import Toggle from "./toggle";
import { ify, type Content } from "./utils";

export type ToggleControl = { id: string; checked: boolean; onChange: FormEventHandler<HTMLInputElement> };

function side(content: Content<[checked: boolean, id: string]> | undefined, checked: boolean, id: string) {
  if (typeof content === "function") return content(checked, id);
  return content ? <label htmlFor={id} className="toggle-field-label">{content}</label> : null;
}

export default function ToggleField({
  id, checked, defaultChecked = false, onChange, left, right, className, children
}: {
  id?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  left?: Content<[checked: boolean, id: string]>;
  right?: Content<[checked: boolean, id: string]>;
  className?: string;
  children?: (toggle: ToggleControl) => ReactNode;
}) {
  const generated = "--tw-toggle-field-" + useId();
  const [own, setOwn] = useState(defaultChecked);
  const on = checked ?? own;
  const toggle: ToggleControl = {
    id: id ?? generated,
    checked: on,
    onChange: (event) => {
      setOwn(event.currentTarget.checked);
      onChange?.(event.currentTarget.checked);
    }
  };
  return (
    <div className={ify("toggle-field", className)}>
      {side(left, on, toggle.id)}
      {children ? children(toggle) : <Toggle {...toggle} />}
      {side(right, on, toggle.id)}
    </div>
  );
}

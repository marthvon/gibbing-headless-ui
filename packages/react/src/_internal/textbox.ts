import type { InputEventHandler, InputHTMLAttributes, ReactNode } from "react";

export type TextMode = "text" | "search" | "none" | "tel" | "url" | "email" | "numeric" | "decimal";
export type TextField = HTMLInputElement | HTMLTextAreaElement;

const MODE_TYPES: Readonly<Partial<Record<TextMode, string>>> = { none: "text", numeric: "number", decimal: "number" };

export function inputType(mode: TextMode): string {
  return MODE_TYPES[mode] ?? mode;
}

export type TextGuard = { test(value: string): boolean };

export function guardInput(guard: TextGuard): InputEventHandler<TextField> {
  return (event) => {
    const field = event.currentTarget;
    const next = field.value.slice(0, field.selectionStart ?? 0) + (event.nativeEvent.data ?? event.nativeEvent.dataTransfer?.getData("text/plain") ?? "") + field.value.slice(field.selectionEnd ?? 0);
    if (!guard.test(next)) event.preventDefault();
  };
}

export type TextboxAction = { target: string; revealed: boolean; reveal: () => void; clear: () => void };

export function clearField(field: TextField | null | undefined) {
  if (!field) return;
  const proto = field instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(proto, "value")?.set?.call(field, "");
  field.dispatchEvent(new Event("input", { bubbles: true }));
  field.focus();
}

export type FieldBase = Omit<InputHTMLAttributes<TextField>, "className" | "children" | "inputMode" | "placeholder" | "type" | "onChange" | "value" | "height"> & {
  label?: string;
  height?: number;
  wrap?: boolean;
  formId?: string;
  error?: string | null;
  className?: string;
  boxClass?: string;
  action?: (action: TextboxAction) => ReactNode;
};

"use client";

import type { InputHTMLAttributes, ReactNode } from "react";
import { forwardRef, useId, useRef } from "react";
import { useReveal, type ActionProps } from "./_internal/action";
import { clearField, guardInput, inputType, type TextField, type TextGuard, type TextMode } from "./_internal/textbox";
import { bindRef, ify } from "./utils";

export type { TextboxAction, TextMode } from "./_internal/textbox";

export type TextboxProps = {
  label?: string;
  error?: string | null;
  formId?: string;
  mode?: TextMode;
  guard?: TextGuard;
  height?: number;
  wrap?: boolean;
  className?: string;
  boxClass?: string;
  lead?: ReactNode;
  caption?: (text: string, id: string) => ReactNode;
  message?: (error: string | undefined, id: string) => ReactNode;
} & ActionProps & Omit<InputHTMLAttributes<TextField>, "className" | "children" | "inputMode" | "placeholder" | "type">;

const TextboxB = forwardRef<TextField, TextboxProps>(({
  label, error, formId, mode = "text", guard, height = 2.75, wrap = false,
  className, boxClass, lead, caption, message, style,
  secret = false, revealed, onReveal, action, ...rest
}, ref) => {
  const id = (formId ? `${formId}-` : "--tw-textbox-") + useId();
  const messageId = `${id}-message`;
  const [shown, toggle] = useReveal(revealed, onReveal);
  const hidden = secret && height <= 3.25;
  const box = useRef<TextField | null>(null);
  const led = !!lead;
  const field = {
    ...rest,
    id,
    inputMode: mode,
    placeholder: "ㅤ",
    "aria-invalid": !!error,
    "aria-describedby": messageId,
    className: ify("textbox-b-box", !wrap && "whitespace-nowrap", !!action && !led && "textbox-action-space", boxClass),
    style: led ? (height > 3.25 ? { height: `${height}rem` } : undefined) : { height: `${height}rem`, ...style },
    onBeforeInput: guard ? guardInput(guard) : undefined,
    ref: (el: TextField | null) => { box.current = el; bindRef(ref, el); }
  };
  return (
    <div className={ify("textbox-b", className)}>
      <div className={ify("textbox-b-frame", led && "textbox-b-lead", led && !!action && "textbox-action-space")} data-invalid={led && error ? "" : undefined}
        style={led ? { minHeight: `${height}rem`, ...style } : undefined}>
        {lead}
        {height > 3.25
          ? <textarea {...field}></textarea>
          : <input {...field} type={hidden && !shown ? "password" : inputType(mode)} />}
        {label ? (caption ? caption(label, id) : <label htmlFor={id} className="textbox-b-label textbox-b-float">{label}</label>) : null}
        {action?.({ target: id, revealed: shown, reveal: toggle, clear: () => clearField(box.current) })}
      </div>
      {message ? message(error ?? undefined, messageId) : <p id={messageId} aria-live="polite" className="textbox-b-message">{error || "ㅤ"}</p>}
    </div>
  );
});
TextboxB.displayName = "TextboxB";
export default TextboxB;

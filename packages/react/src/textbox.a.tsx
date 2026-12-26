"use client";

import type { CSSProperties, FocusEventHandler, FormEventHandler, ForwardedRef, InputHTMLAttributes, ReactNode } from "react";
import { forwardRef, useId, useRef } from "react";
import { useReveal, type ActionProps } from "./_internal/action";
import { clearField, guardInput, type TextField, type TextGuard } from "./_internal/textbox";
import { bindRef, ify } from "./utils";

export type { TextboxAction } from "./_internal/textbox";

type TextboxProps = {
  formId?: string, label?: string, maxLength?: number,
  mode?: "text"|"search"|"none"|"tel"|"url"|"email"|"numeric"|"decimal", guard?: TextGuard,
  height?: number, wrap?: boolean, text_size?: string|"text-*", 
  border_active?: string|"border-*", border_error?: string|"border-*",
  className ?: string, boxClass?: string, labelClass?: string, name?: string, lead?: ReactNode,
  error ?: string|null, onBlur ?: FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>,
  onChange?: FormEventHandler<HTMLInputElement | HTMLTextAreaElement>,
} & ActionProps & Omit<InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement>, "className" | "children" | "inputMode" | "placeholder" | "type" | "onChange" | "onBlur">;

const Textbox = forwardRef<HTMLInputElement | HTMLTextAreaElement, TextboxProps>(({
  className, boxClass, labelClass, 
  border_active, border_error="border-red-600",
  mode="text", height=2.25, guard, maxLength,
  text_size="text-base", wrap=false, onChange,
  onBlur, formId, label, error, name,
  secret=false, revealed, onReveal, action, lead, style, ...rest
} : TextboxProps, 
  ref : ForwardedRef<HTMLTextAreaElement | HTMLInputElement>) => 
{
  const form_uuid = (formId ? `${formId}-` : "--tw-textbox-") + useId();
  const [shown, toggle] = useReveal(revealed, onReveal);
  const hidden = secret && height <= 3.25;
  const box = useRef<TextField | null>(null);
  const keep = (el: TextField | null) => { box.current = el; bindRef(ref, el); };
  const guardCallback = guard ? guardInput(guard) : undefined
  const boxClasses = ify("peer textbox-a0",text_size,boxClass,!wrap && 'whitespace-nowrap',!!action && "textbox-action-space",error? border_error : ify('textbox-a1',border_active));
  return (
    <div className={ify("relative m-2", lead ? "textbox-a-led" : "flex flex-col", className)} style={action ? { "--textbox-action-top": `${height / 2}rem` } as CSSProperties : undefined}>
      { lead ? <div className="textbox-a-lead">{lead}</div> : null }
      { height > 3.25 ?
        <textarea {...rest} name={name} className={boxClasses} onBeforeInput={guardCallback}
            ref={keep} style={{...style, height: `${height}rem`}} inputMode={mode} id={form_uuid} placeholder="ㅤ" onBlur={onBlur} onChange={onChange} maxLength={maxLength}></textarea>
        : <input {...rest} name={name} className={boxClasses} 
            ref={keep} style={{...style, height: `${height}rem`}} 
            type={hidden && !shown ? "password" : ({"none":"text","numeric":"number","decimal":"number"}[mode as string] ?? mode)} maxLength={maxLength} 
            inputMode={mode} id={form_uuid} placeholder="ㅤ" onBlur={onBlur} onChange={onChange} onBeforeInput={guardCallback} />
      }{ error ? 
        <label className={ify("textbox-text-a textbox-error-a pointer-events-none",labelClass)} htmlFor={form_uuid}>{error}</label>
        : <label className={ify("textbox-text-a textbox-label-a pointer-events-none",labelClass)} 
          htmlFor={form_uuid}>{label}</label>
      }
      { action?.({ target: form_uuid, revealed: shown, reveal: toggle, clear: () => clearField(box.current) }) }
    </div>
  );
});
Textbox.displayName = 'Textbox';
export default Textbox;

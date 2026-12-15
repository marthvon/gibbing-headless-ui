"use client";

import type { FormEventHandler, ForwardedRef, ReactNode } from "react";
import { forwardRef, useId } from "react";
import { ify } from "./utils";

type ToggleProps = {
  id?: string, formId?: string, label?: string, children ?: ReactNode
  className?: string, trackClass?: string, thumbClass?: string,
  checked?: boolean, defaultChecked?: boolean,
  onChange?: FormEventHandler<HTMLInputElement>, name?: string,
  "aria-describedby"?: string
};

const Toggle = forwardRef<HTMLInputElement, ToggleProps>(({
  id, formId, label, className, trackClass, thumbClass, children, checked, defaultChecked, onChange, name,
  "aria-describedby": describedBy
}, ref: ForwardedRef<HTMLInputElement>) => {
  const generated = `${formId}-${label}-${useId()}`;
  const inputId = id ?? generated;
  return (<div className={ify("layers toggle-base",className)}>
    <input name={name} ref={ref} id={inputId} type="checkbox" role="switch" className="peer sr-only"
      aria-label={label} aria-describedby={describedBy} checked={checked} defaultChecked={defaultChecked}
      onChange={(e) => {e.target.value = e.target.checked.toString(); onChange && onChange(e)}} />
    <div className={ify("layer toggle-track",trackClass)}></div>
    <div className="layer toggle-thumb-wrapper"><div className={ify("toggle-thumb",thumbClass)}>{ children }</div></div>
    <label htmlFor={inputId} className="layer cursor-pointer"></label>
  </div>);
});
Toggle.displayName = "Toggle";
export default Toggle;
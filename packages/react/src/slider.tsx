"use client";

import type { ChangeEvent, FormEventHandler, ForwardedRef } from "react";
import { forwardRef, useState } from "react";
import { formatValue, labelWidth } from "./_internal/slider";
import { ify } from "./utils";

type SliderProps = {
  formId?: string, label?: string,
  max: number, min?: number, step?: number, defaultValue?: number, value?: number,
  onInput?: FormEventHandler<HTMLInputElement>, onChange?: FormEventHandler<HTMLInputElement>,
  className?: string, trackClass?: string, thumbClass?: string, backtrackClass?: string,
  labelPos?: 'l'|'i'|'r', labelClass?: string, labelParse?: (n:number)=>string, name?: string
};
function findPercent(min:number, curr:number, max:number) {
  return (curr-min)/(max-min);
}
const Slider = forwardRef<HTMLInputElement, SliderProps>(({
  formId, label,
  max, min=0, step, defaultValue, value, 
  onChange, onInput, labelParse,
  className, trackClass, thumbClass, backtrackClass, 
  labelPos, labelClass, name
} : SliderProps, 
  ref?: ForwardedRef<HTMLInputElement>) => 
{
  const [ own, setOwn ] = useState(defaultValue??min);
  const [ dragging, setDragging ] = useState(false);
  const thumb_pos = value ?? own;
  const p = (findPercent(min, thumb_pos, max)*100) + '%';
  const shown = formatValue(thumb_pos, step ?? 1, labelParse);
  const core = (<div data-dragging={dragging||undefined} className={ify("layers items-center w-full",(labelPos==undefined||labelPos=='i')&&className)}>
    <div className="layer slider-backtrack w-full"></div>
    <div style={{width: p}} className={ify("layer slider-track pointer-events-none",trackClass)}></div>
    <div style={{marginLeft: p, transform: `translateX(-${p})`}} 
      className={ify("layer slider-thumb flex box pointer-events-none",thumbClass)}>
        {labelPos=='i'? <span className={ify("flex box slider-label-in",labelClass)}>{shown}</span> :''}
    </div>
    <input name={name} id={`${formId}-${label}`} type="range" ref={ref} max={max} min={min} step={step}
      aria-label={label} aria-valuetext={labelParse ? shown : undefined}
      className={ify("layer w-full appearance-none cursor-pointer opacity-0",backtrackClass)} 
      {...(value === undefined ? { defaultValue: defaultValue??min, onChange } : { value, onChange: (e: ChangeEvent<HTMLInputElement>) => onChange?.(e) })}
      onInput={(e) => { setOwn(Number((e.target as HTMLInputElement).value)); onInput && onInput(e) }}
      onPointerMove={(e) => setDragging(e.buttons === 1)} onPointerUp={() => setDragging(false)} onPointerCancel={() => setDragging(false)}
    />
  </div>);
  return labelPos && labelPos != 'i'? (<div className={ify("flex",labelPos=='r'&&"flex-row-reverse",className)}>
    <span style={{width: labelWidth(min, max, step ?? 1, labelParse)}} className={ify("slider-label-out",labelPos=='r'?"text-right":"text-left",labelClass)}>{shown}</span>
    { core }
  </div>) : core;
})
Slider.displayName = "Slider";
export default Slider;
import type { ReactNode } from "react";
import { stepState, type Step, type StepState, type TabHeaderProps } from "../_internal/tabs";
import { ify } from "../utils";

export type { Step, StepState, TabHeaderProps } from "../_internal/tabs";
export type StepBadge = { step: Step; at: number; state: StepState };

export default function StepperHeader({ tabs, index, listClass, tabClass, list, item, badge }: TabHeaderProps<Step> & {
  badge?: (badge: StepBadge) => ReactNode;
}) {
  return (
    <div {...list} className={ify("stepper-header", listClass)}>
      {tabs.map((step, at) => {
        const state = stepState(step, at, index);
        return (
          <button key={step.key} type="button" {...item(step, at)} data-state={state} className={ify("stepper-step", tabClass)}>
            <span className="stepper-badge">
              {badge ? badge({ step, at, state }) : state === "complete" ? (
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="stepper-check"><path d="m3.5 8.5 3 3 6-7" /></svg>
              ) : at + 1}
            </span>
            <span className="stepper-text">
              <span className="stepper-title">{typeof step.label === "function" ? step.label(at === index) : step.label}</span>
              {step.summary && <span className="stepper-summary">{step.summary}</span>}
            </span>
          </button>
        );
      })}
    </div>
  );
}

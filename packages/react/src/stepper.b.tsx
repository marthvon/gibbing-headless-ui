"use client";

import type { ReactNode } from "react";
import TabB from "./tab.b";
import type { Step, TabHeaderProps } from "./_internal/tabs";
import { ify } from "./utils";

export type { Step, StepState, TabHeaderProps } from "./_internal/tabs";

export default function StepperB({
  steps, active, defaultActive, onChange, mount = "always", vertical = false, label, className, panelsClass, panelClass, header
}: {
  steps: readonly Step[];
  active?: string;
  defaultActive?: string;
  onChange?: (key: string) => void;
  mount?: "always" | "lazy" | "shown";
  vertical?: boolean;
  label?: string;
  className?: string;
  panelsClass?: string;
  panelClass?: string;
  header: (props: TabHeaderProps<Step>) => ReactNode;
}) {
  return (
    <TabB tabs={steps} active={active} defaultActive={defaultActive} onChange={onChange} mount={mount} vertical={vertical} label={label}
      className={ify("stepper", className)} panelsClass={panelsClass} panelClass={panelClass} header={header} />
  );
}

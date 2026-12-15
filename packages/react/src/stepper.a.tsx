"use client";

import type { ReactNode } from "react";
import TabA from "./tab.a";
import { TabPreset } from "./presets.client";
import type { Step, TabHeaderProps } from "./_internal/tabs";
import { ify } from "./utils";

export type { Step, StepState, TabHeaderProps } from "./_internal/tabs";

export default function StepperA({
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
    <TabA tabs={steps} active={active} defaultActive={defaultActive} onChange={onChange} mount={mount} vertical={vertical} label={label}
      preset={vertical ? TabPreset.SLIDE_Y : TabPreset.SLIDE_X} className={ify("stepper", className)} panelsClass={panelsClass} panelClass={panelClass} header={header} />
  );
}

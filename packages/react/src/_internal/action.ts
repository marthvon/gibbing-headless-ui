import { useState, type ReactNode } from "react";
import type { TextboxAction } from "./textbox";

export type ActionProps = {
  secret?: boolean;
  revealed?: boolean;
  onReveal?: (revealed: boolean) => void;
  action?: (action: TextboxAction) => ReactNode;
};

export function useReveal(revealed: boolean | undefined, onReveal: ((revealed: boolean) => void) | undefined) {
  const [own, setOwn] = useState(false);
  const shown = revealed ?? own;
  return [shown, () => {
    setOwn(!shown);
    onReveal?.(!shown);
  }] as const;
}

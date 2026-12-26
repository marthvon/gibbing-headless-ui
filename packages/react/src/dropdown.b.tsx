"use client";

import type { CSSProperties, MouseEvent, ReactNode } from "react";
import { useEffect, useId, useRef, useState } from "react";
import { DropdownBPreset } from "./presets.client";
import { anchorScope, placePopover } from "./_internal/popover";
import { ify } from "./utils";

export type DropdownBAnchor = { menuId: string; open: boolean; style: CSSProperties };

export type DropdownBProps = {
  preset?: DropdownBPreset;
  open?: boolean;
  onToggle?: (open: boolean) => void;
  label?: string;
  formId?: string;
  stretch?: boolean;
  className?: string;
  triggerClass?: string;
  menuClass?: string;
  menu: (close: () => void) => ReactNode;
  children?: (open: boolean) => ReactNode;
  anchor?: (anchor: DropdownBAnchor) => ReactNode;
};

function keepFocus(event: MouseEvent) {
  event.preventDefault();
}

export default function DropdownB({
  preset = DropdownBPreset.BOTTOM, open, onToggle, label, formId, stretch = false, className, triggerClass, menuClass, menu, children, anchor
}: DropdownBProps) {
  const id = useId();
  const menuId = (formId ? `${formId}-` : "--tw-dropdown-b-") + id;
  const scope = anchorScope("dropdown-b", id);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(open ?? false);
  const latest = useRef({ preset, stretch, open, onToggle });
  latest.current = { preset, stretch, open, onToggle };

  useEffect(() => {
    const node = box.current;
    if (!node) return;
    const toggled = (event: Event) => {
      const at = trigger.current ?? root.current?.querySelector<HTMLElement>("[style*='--dropdown-b-anchor']") ?? root.current?.querySelector<HTMLElement>("input, textarea") ?? root.current;
      placePopover(event, at, latest.current.preset.endsWith("-end") ? "end" : "start", latest.current.stretch);
      const next = (event as ToggleEvent).newState === "open";
      setShown(next);
      if (next !== latest.current.open) latest.current.onToggle?.(next);
    };
    node.addEventListener("toggle", toggled);
    return () => node.removeEventListener("toggle", toggled);
  }, []);

  useEffect(() => {
    const node = box.current;
    if (open === undefined || !node || node.matches(":popover-open") === open) return;
    if (open) node.showPopover();
    else node.hidePopover();
  }, [open]);

  return (
    <div ref={root} className={ify("dropdown-b", anchor && "dropdown-b-anchored", className)}>
      {anchor ? anchor({ menuId, open: shown, style: { anchorName: scope, "--dropdown-b-anchor": scope } as CSSProperties }) : (
        <button ref={trigger} type="button" {...{ popovertarget: menuId }} aria-label={label} aria-haspopup="true" aria-expanded={shown}
          className={ify("dropdown-b-trigger", triggerClass)} style={{ anchorName: scope } as CSSProperties}>
          {children?.(shown)}
        </button>
      )}
      <div ref={box} id={menuId} {...{ popover: anchor ? "manual" : "auto" }} className={ify("dropdown-b-menu", preset, stretch && "dropdown-b-stretch", menuClass)}
        style={{ positionAnchor: scope } as CSSProperties} onMouseDown={anchor ? keepFocus : undefined}>
        {menu(() => box.current?.hidePopover())}
      </div>
    </div>
  );
}

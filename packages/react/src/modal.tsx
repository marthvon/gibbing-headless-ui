"use client";

import type { ReactNode } from "react";
import { useEffect, useId, useRef, useState } from "react";
import { ify, zLayer, type Content } from "./utils";
import { ModalPreset } from "./presets.client";
import { usePresence } from "./_internal/mount";
import { escapeSwitch, focusDialog, holdFocus, pressSwitch } from "./_internal/switch";

const BOX = "box";

export default function Modal({
  id, open, onToggle, mount = "always", preset = ModalPreset.CENTER, zIndex, label,
  className, wrapperClass, backdropClass, modalClass, trigger, close, children
}: {
  id?: string;
  open?: boolean;
  onToggle?: (open: boolean) => void;
  mount?: "always" | "lazy" | "shown";
  preset?: ModalPreset;
  zIndex?: number;
  label?: string;
  className?: string;
  wrapperClass?: string;
  backdropClass?: string;
  modalClass?: string;
  trigger?: Content<[id: string]>;
  close?: Content<[id: string]>;
  children?: ReactNode | ((open: boolean) => ReactNode);
}) {
  const generated = "--tw-modal-" + useId();
  const switchId = id ?? generated;
  const input = useRef<HTMLInputElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const opener = useRef<Element | null>(null);
  const [shown, show] = useState(open ?? false);
  const presence = usePresence(shown ? BOX : null, mount, () => layer.current);

  useEffect(() => {
    if (open === undefined || !input.current || input.current.checked === open) return;
    input.current.checked = open;
    show(open);
    focusDialog(open, box.current, opener);
  }, [open]);

  useEffect(() => (shown && box.current ? holdFocus(box.current) : undefined), [shown]);

  return (
    <div className={ify("modal", preset, className)} style={zLayer(zIndex)}>
      <input ref={input} id={switchId} type="checkbox" defaultChecked={open} className="ghost-node peer modal-switch"
        onChange={(event) => {
          show(event.currentTarget.checked);
          focusDialog(event.currentTarget.checked, box.current, opener);
          onToggle?.(event.currentTarget.checked);
        }} />
      {typeof trigger === "function" ? trigger(switchId) : trigger !== undefined && (
        <label htmlFor={switchId} className="modal-trigger">
          <span role="button" tabIndex={0} className="modal-handle" onKeyDown={(event) => pressSwitch(event, input.current)}>{trigger}</span>
        </label>
      )}
      <div ref={layer} className={ify("modal-layer", wrapperClass)}>
        <label htmlFor={switchId} aria-hidden="true" className={ify("modal-backdrop", backdropClass)}><div className="h-full w-full"></div></label>
        <div ref={box} role="dialog" aria-modal="true" aria-label={label} tabIndex={-1} className={ify("modal-box", modalClass)}
          onKeyDown={(event) => escapeSwitch(event, input.current)}>
          {typeof close === "function" ? close(switchId) : (
            <label htmlFor={switchId} className="modal-close">
              <span role="button" tabIndex={0} aria-label="Close" className="modal-handle" onKeyDown={(event) => pressSwitch(event, input.current)}>{close ?? "✕"}</span>
            </label>
          )}
          {presence.mounted(mount, BOX) && (typeof children === "function" ? children(shown) : children)}
        </div>
      </div>
    </div>
  );
}

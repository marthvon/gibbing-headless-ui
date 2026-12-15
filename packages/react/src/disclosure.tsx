"use client";

import type { ReactNode } from "react";
import { useEffect, useId, useRef, useState } from "react";
import { ify, type Content } from "./utils";
import { DisclosurePreset } from "./presets.client";
import { usePresence } from "./_internal/mount";
import { pressSwitch } from "./_internal/switch";

const BODY = "body";

export default function Disclosure({
  summary, id, open, name, onToggle, mount = "always", preset = DisclosurePreset.BOTTOM,
  className, mainClass, regionClass, bodyClass, chevron, children
}: {
  summary: Content<[id: string, open: boolean]>;
  id?: string;
  open?: boolean;
  name?: string;
  onToggle?: (open: boolean) => void;
  mount?: "always" | "lazy" | "shown";
  preset?: DisclosurePreset;
  className?: string;
  mainClass?: string;
  regionClass?: string;
  bodyClass?: string;
  chevron?: Content;
  children?: ReactNode | ((open: boolean) => ReactNode);
}) {
  const generated = "--tw-disclosure-" + useId();
  const switchId = id ?? generated;
  const input = useRef<HTMLInputElement>(null);
  const closer = useRef<HTMLInputElement>(null);
  const [shown, show] = useState(open ?? false);
  const last = useRef(open ?? false);
  const toggled = useRef(onToggle);
  toggled.current = onToggle;
  const [rootClass, regionPreset] = preset.split(" | ");
  const target = name && shown ? `${switchId}-close` : switchId;
  const region = useRef<HTMLDivElement>(null);
  const presence = usePresence(shown ? BODY : null, mount, () => region.current);

  function changed() {
    const now = !!input.current?.checked;
    if (now === last.current) return;
    last.current = now;
    show(now);
    toggled.current?.(now);
  }

  useEffect(() => {
    if (open === undefined || !input.current || input.current.checked === open) return;
    input.current.checked = open;
    last.current = open;
    show(open);
  }, [open]);

  useEffect(() => {
    if (!name) return;
    const group = (event: Event) => {
      if (event.target instanceof HTMLInputElement && event.target.name === name) changed();
    };
    document.addEventListener("change", group);
    return () => document.removeEventListener("change", group);
  }, [name]);

  return (
    <div className={ify("with-navbar disclosure", rootClass, className)}>
      <input ref={input} id={switchId} type={name ? "radio" : "checkbox"} name={name} defaultChecked={open} className="ghost-node peer disclosure-switch"
        onChange={changed} />
      <div className={ify("main-content disclosure-main", mainClass)}>
        {typeof summary === "function" ? summary(target, shown) : (
          <label htmlFor={target} className="disclosure-summary">
            <span role="button" tabIndex={0} aria-expanded={shown} aria-controls={`${switchId}-body`} className="disclosure-handle"
              onKeyDown={(event) => pressSwitch(event, name && shown ? closer.current : input.current)}>
              {summary}
              {typeof chevron === "function" ? chevron() : (
                <span aria-hidden="true" className="disclosure-chevron">
                  {chevron ?? (
                    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4">
                      <path d="m5 8 5 5 5-5" />
                    </svg>
                  )}
                </span>
              )}
            </span>
          </label>
        )}
      </div>
      <div ref={region} className={ify("disclosure-region", regionPreset, regionClass)}>
        <div id={`${switchId}-body`} className={ify("disclosure-body", bodyClass)}>
          {presence.mounted(mount, BODY) && (typeof children === "function" ? children(shown) : children)}
        </div>
      </div>
      {name ? <input ref={closer} id={`${switchId}-close`} type="radio" name={name} className="ghost-node" /> : null}
    </div>
  );
}

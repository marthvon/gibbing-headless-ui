"use client";

import type { ReactNode } from "react";
import { useEffect, useId, useReducer, useRef, useState } from "react";
import { Presence } from "./_internal/mount";
import { observeSize, unobserveSize } from "./_internal/resize";
import { spyStep, stepOffset, tabPanel, type Step, type TabHeaderProps } from "./_internal/tabs";
import { ify } from "./utils";

export type { Step, StepState, TabHeaderProps } from "./_internal/tabs";

export default function StepperZ({
  steps, active, defaultActive, onChange, mount = "always", vertical = false, label, className, bodyClass, sectionClass, header
}: {
  steps: readonly Step[];
  active?: string;
  defaultActive?: string;
  onChange?: (key: string) => void;
  mount?: "always" | "lazy";
  vertical?: boolean;
  label?: string;
  className?: string;
  bodyClass?: string;
  sectionClass?: string;
  header: (props: TabHeaderProps<Step>) => ReactNode;
}) {
  const base = "--tw-stepper-" + useId();
  const [chosen, choose] = useState(defaultActive);
  const current = (steps.find((step) => step.key === (active ?? chosen)) ?? steps[0])?.key ?? null;
  const index = steps.findIndex((step) => step.key === current);
  const [, rerender] = useReducer((count: number) => count + 1, 0);
  const [presence] = useState(() => new Presence(rerender));
  if (current !== null) presence.see(current);
  const body = useRef<HTMLDivElement>(null);
  const sections = useRef<(HTMLElement | null)[]>([]);
  const motion = useRef({ mounted: false, reported: null as string | null, pinned: null as string | null, frame: 0, settle: undefined as ReturnType<typeof setTimeout> | undefined });
  const latest = useRef({ steps, current, onChange });
  latest.current = { steps, current, onChange };
  const keys = steps.map((step) => step.key).join("\n");

  function aim(smooth: boolean) {
    const node = body.current;
    const at = latest.current.steps.findIndex((step) => step.key === motion.current.pinned);
    if (!node || at < 0) return;
    const top = Math.min(stepOffset(sections.current, at), node.scrollHeight - node.clientHeight);
    if (Math.abs(node.scrollTop - top) >= 1) node.scrollTo({ top, behavior: smooth ? "smooth" : "instant" });
  }

  function rest() {
    clearTimeout(motion.current.settle);
    motion.current.settle = setTimeout(() => aim(false), 150);
  }

  function reveal(key: string | null, smooth: boolean) {
    motion.current.reported = key;
    motion.current.pinned = key;
    aim(smooth);
    rest();
  }

  function go(key: string) {
    if (key !== current) {
      choose(key);
      onChange?.(key);
    }
    reveal(key, true);
  }

  function scrolled() {
    if (motion.current.pinned !== null) return rest();
    cancelAnimationFrame(motion.current.frame);
    motion.current.frame = requestAnimationFrame(() => {
      const node = body.current;
      if (!node) return;
      const { steps, current, onChange } = latest.current;
      const key = spyStep(node, sections.current, steps);
      if (key === undefined || key === current) return;
      motion.current.reported = key;
      choose(key);
      onChange?.(key);
    });
  }

  function interrupt() {
    motion.current.pinned = null;
    clearTimeout(motion.current.settle);
  }

  useEffect(() => {
    reveal(latest.current.current, false);
    motion.current.mounted = true;
    const state = motion.current;
    return () => {
      cancelAnimationFrame(state.frame);
      clearTimeout(state.settle);
    };
  }, []);

  useEffect(() => {
    if (motion.current.mounted && current !== motion.current.reported) reveal(current, true);
  }, [current]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver((entries) => {
      let fresh = false;
      for (const entry of entries) if (entry.isIntersecting && presence.see((entry.target as HTMLElement).dataset.key ?? "")) fresh = true;
      if (fresh) rerender();
    });
    const watched = sections.current.filter((section): section is HTMLElement => section !== null);
    for (const section of watched) {
      observer.observe(section);
      observeSize(section, () => motion.current.pinned !== null && rest());
    }
    return () => {
      observer.disconnect();
      for (const section of watched) unobserveSize(section);
    };
  }, [keys, presence]);

  const heading: TabHeaderProps<Step> = {
    tabs: steps,
    index,
    list: { role: "navigation", "aria-label": label, "aria-orientation": undefined, "data-orientation": vertical ? "vertical" : "horizontal", onKeyDown: undefined },
    item: (step, at) => ({
      id: `${base}-step-${at}`,
      role: undefined,
      "aria-controls": `${base}-section-${at}`,
      "aria-selected": undefined,
      "aria-current": at === index ? "step" : undefined,
      tabIndex: 0,
      disabled: step.disabled,
      "data-key": step.key,
      onClick: () => go(step.key)
    })
  };

  return (
    <div className={ify("stepper-z", vertical && "stepper-z-vertical", className)}>
      {header(heading)}
      <div ref={body} className={ify("stepper-z-body", bodyClass)} onScroll={scrolled} onWheel={interrupt} onTouchStart={interrupt} onPointerDown={interrupt} onKeyDown={interrupt}>
        {steps.map((step, at) => {
          const live = presence.mounted(mount, step.key);
          return (
            <section key={step.key} id={`${base}-section-${at}`} aria-labelledby={`${base}-step-${at}`} data-key={step.key} data-active={at === index || undefined}
              data-pending={!live || undefined} className={ify("stepper-z-section", sectionClass)} ref={(node) => {
                sections.current[at] = node;
                node?.toggleAttribute("inert", !!step.disabled);
              }}>
              {live && tabPanel(step, at === index)}
            </section>
          );
        })}
      </div>
    </div>
  );
}

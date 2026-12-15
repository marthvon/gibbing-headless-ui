import type { KeyboardEvent } from "react";
import { useEffect, useId, useRef } from "react";
import { ify } from "../utils";

export function TimeWheel({ items, index, label, visible, onPick, wheelClass, optionClass }: {
  items: readonly string[];
  index: number;
  label: string;
  visible: boolean;
  onPick: (index: number) => void;
  wheelClass?: string;
  optionClass?: string;
}) {
  const base = `--tw-time-wheel-${useId()}`;
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const reported = useRef<number | undefined>(undefined);
  const latest = useRef({ index, items, onPick });
  latest.current = { index, items, onPick };

  const row = () => box.current?.querySelector<HTMLElement>('[role="option"]')?.offsetHeight ?? 0;

  function align() {
    const node = box.current;
    const height = row();
    const at = latest.current.index;
    if (!node || !height || at < 0 || Math.round(node.scrollTop / height) === at) return;
    node.scrollTo({ top: at * height, behavior: "instant" });
  }

  useEffect(() => {
    if (!visible) return;
    reported.current = undefined;
    const next = requestAnimationFrame(align);
    return () => cancelAnimationFrame(next);
  }, [visible]);

  useEffect(() => {
    if (index === reported.current) return;
    const next = requestAnimationFrame(align);
    return () => cancelAnimationFrame(next);
  }, [index]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function scrolled() {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const node = box.current;
      const height = row();
      if (!node || !height) return;
      const at = Math.max(0, Math.min(latest.current.items.length - 1, Math.round(node.scrollTop / height)));
      reported.current = at;
      if (at !== latest.current.index) latest.current.onPick(at);
    });
  }

  function go(at: number) {
    const node = box.current;
    const height = row();
    const to = Math.max(0, Math.min(items.length - 1, at));
    if (!node) return;
    if (Math.abs(node.scrollTop - to * height) < 1) {
      if (to !== index) onPick(to);
    } else node.scrollTo({ top: to * height, behavior: "smooth" });
  }

  function pressed(event: KeyboardEvent<HTMLDivElement>) {
    const from = Math.max(0, index);
    const to = event.key === "ArrowDown" ? from + 1
      : event.key === "ArrowUp" ? from - 1
      : event.key === "PageDown" ? from + 5
      : event.key === "PageUp" ? from - 5
      : event.key === "Home" ? 0
      : event.key === "End" ? items.length - 1
      : undefined;
    if (to === undefined) return;
    event.preventDefault();
    go(to);
  }

  return (
    <div ref={box} role="listbox" tabIndex={0} aria-label={label} aria-activedescendant={index >= 0 ? `${base}-${index}` : undefined}
      className={ify("time-wheel", wheelClass)} onScroll={scrolled} onKeyDown={pressed}>
      {items.map((item, at) => (
        <div key={item} id={`${base}-${at}`} role="option" tabIndex={-1} aria-selected={at === index} className={ify("time-wheel-option", optionClass)} onClick={() => go(at)}>{item}</div>
      ))}
    </div>
  );
}

import { useEffect, useReducer, useState } from "react";

export type Mount = "always" | "lazy" | "shown";

export function settleTime(node: Element | null | undefined): number {
  if (!node) return 0;
  const style = getComputedStyle(node);
  const delays = style.transitionDelay.split(",");
  return style.transitionDuration.split(",").reduce((longest, duration, at) => {
    const total = (parseFloat(duration) + parseFloat(delays[at % delays.length])) * 1000;
    return Number.isFinite(total) ? Math.max(longest, total) : longest;
  }, 0);
}

export class Presence {
  private readonly seen = new Set<string>();
  private readonly leaving = new Map<string, ReturnType<typeof setTimeout> | undefined>();
  private current: string | null = null;

  constructor(private readonly changed: () => void) {}

  track(key: string | null, mount: Mount): boolean {
    if (key === this.current) return false;
    if (mount === "shown" && this.current !== null && !this.leaving.has(this.current)) this.leaving.set(this.current, undefined);
    if (key !== null) {
      clearTimeout(this.leaving.get(key));
      this.leaving.delete(key);
      this.seen.add(key);
    }
    this.current = key;
    return true;
  }

  see(key: string): boolean {
    if (this.seen.has(key)) return false;
    this.seen.add(key);
    return true;
  }

  settle(node: (key: string) => Element | null | undefined) {
    for (const [key, timer] of this.leaving) {
      if (timer !== undefined) continue;
      const wait = settleTime(node(key));
      if (wait > 0) this.leaving.set(key, setTimeout(() => this.drop(key), wait));
      else this.drop(key);
    }
  }

  mounted(mount: Mount, key: string): boolean {
    if (mount === "always" || key === this.current) return true;
    return mount === "lazy" ? this.seen.has(key) : this.leaving.has(key);
  }

  stop() {
    for (const timer of this.leaving.values()) clearTimeout(timer);
    this.leaving.clear();
  }

  private drop(key: string) {
    this.leaving.delete(key);
    this.changed();
  }
}

export function usePresence(shown: string | null, mount: Mount, node: (key: string) => Element | null | undefined): Presence {
  const [, rerender] = useReducer((count: number) => count + 1, 0);
  const [presence] = useState(() => new Presence(rerender));
  presence.track(shown, mount);
  useEffect(() => presence.settle(node));
  useEffect(() => () => presence.stop(), [presence]);
  return presence;
}

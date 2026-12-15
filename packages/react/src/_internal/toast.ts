import type { ReactNode } from "react";

export type ToastMode = "stack" | "overlay";
export type ToastControl<D = undefined> = { id: number; data: D; dismiss: () => void };
export type ToastOptions<D = undefined> = { timeout?: number | null; mode?: ToastMode; stackable?: boolean; data?: D; signal?: AbortSignal };
export type ToastContent<D = undefined> = (control: ToastControl<D>) => ReactNode;
export type ToastItem = { id: number; content: ToastContent<any>; control: ToastControl<any>; mode: ToastMode; leaving: boolean };

type Entry = ToastItem & {
  stackable: boolean;
  timeout: number | null;
  shown: boolean;
  paused: boolean;
  remaining: number;
  started: number;
  timer: ReturnType<typeof setTimeout> | undefined;
};

export class ToastQueue {
  private entries: Entry[] = [];
  private items: readonly ToastItem[] = [];
  private readonly listeners = new Set<(items: readonly ToastItem[]) => void>();
  private ids = 0;
  private readonly timeout: number | null;
  private readonly leave: number;

  constructor({ timeout = 5000, leave = 200 }: { timeout?: number | null; leave?: number } = {}) {
    this.timeout = timeout;
    this.leave = leave;
  }

  push<D = undefined>(content: ToastContent<D>, options: ToastOptions<D> = {}): number {
    const id = ++this.ids;
    if (options.signal?.aborted) return id;
    this.entries.push({
      id,
      content,
      control: { id, data: options.data as D, dismiss: () => this.dismiss(id) },
      mode: options.mode ?? "stack",
      stackable: options.stackable ?? true,
      timeout: options.timeout === undefined ? this.timeout : options.timeout,
      leaving: false,
      shown: false,
      paused: false,
      remaining: 0,
      started: 0,
      timer: undefined,
    });
    options.signal?.addEventListener("abort", () => this.dismiss(id), { once: true });
    this.update();
    return id;
  }

  pop() {
    const head = this.entries.find((entry) => !entry.leaving);
    if (head) this.dismiss(head.id);
  }

  dismiss(id: number) {
    const entry = this.entries.find((item) => item.id === id);
    if (!entry || entry.leaving) return;
    clearTimeout(entry.timer);
    if (!entry.shown) return this.remove(entry);
    entry.leaving = true;
    entry.timer = setTimeout(() => this.remove(entry), this.leave);
    this.update();
  }

  clear() {
    for (const entry of [...this.entries]) this.dismiss(entry.id);
  }

  pause(id: number) {
    const entry = this.entries.find((item) => item.id === id);
    if (!entry?.shown || entry.leaving || entry.paused || !entry.timeout) return;
    clearTimeout(entry.timer);
    entry.remaining -= Date.now() - entry.started;
    entry.paused = true;
  }

  resume(id: number) {
    const entry = this.entries.find((item) => item.id === id);
    if (!entry?.paused || entry.leaving) return;
    entry.paused = false;
    this.run(entry);
  }

  get waiting(): number {
    return this.entries.filter((entry) => !entry.shown).length;
  }

  subscribe = (listener: (items: readonly ToastItem[]) => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  snapshot = (): readonly ToastItem[] => this.items;

  private run(entry: Entry) {
    entry.started = Date.now();
    entry.timer = setTimeout(() => this.dismiss(entry.id), entry.remaining);
  }

  private remove(entry: Entry) {
    this.entries = this.entries.filter((item) => item !== entry);
    this.update();
  }

  private update() {
    let last: Entry | undefined;
    for (const entry of this.entries) {
      if (last && (entry.mode === "overlay" || !last.stackable)) break;
      if (!entry.shown) {
        entry.shown = true;
        if (entry.timeout) {
          entry.remaining = entry.timeout;
          this.run(entry);
        }
      }
      last = entry;
    }
    this.items = this.entries.filter((entry) => entry.shown).map(({ id, content, control, mode, leaving }) => ({ id, content, control, mode, leaving }));
    for (const listener of this.listeners) listener(this.items);
  }
}

export function releaseToast(queue: ToastQueue, id: number, toast: HTMLElement, next: EventTarget | null) {
  const focused = next instanceof Node ? toast.contains(next) : toast.contains(document.activeElement);
  if (!focused && !toast.matches(":hover")) queue.resume(id);
}

export type ComboOption = { value: string; label: string };
export type ComboSource<T extends ComboOption> = readonly T[] | ((query: string, signal: AbortSignal) => readonly T[] | Promise<readonly T[]>);
export type ComboState<T extends ComboOption> = { status: "idle" | "loading" | "ready" | "failed"; results: readonly T[]; error?: unknown };

export function matchOptions<T extends ComboOption>(options: readonly T[], query: string): readonly T[] {
  const needle = query.trim().toLowerCase();
  return needle ? options.filter((option) => option.label.toLowerCase().includes(needle)) : options;
}

export class Lookup<T extends ComboOption> {
  state: ComboState<T> = { status: "idle", results: [] };
  private timer: ReturnType<typeof setTimeout> | undefined;
  private controller: AbortController | undefined;

  constructor(private readonly changed: (state: ComboState<T>) => void) {}

  run(source: ComboSource<T>, query: string, delay: number) {
    this.stop();
    if (typeof source !== "function") return this.set({ status: "ready", results: matchOptions(source, query) });
    this.set({ status: "loading", results: this.state.results });
    this.timer = setTimeout(async () => {
      const controller = (this.controller = new AbortController());
      try {
        const results = await source(query, controller.signal);
        if (!controller.signal.aborted) this.set({ status: "ready", results });
      } catch (error) {
        if (!controller.signal.aborted) this.set({ status: "failed", results: [], error });
      }
    }, delay);
  }

  clear() {
    this.stop();
    this.set({ status: "idle", results: [] });
  }

  stop() {
    clearTimeout(this.timer);
    this.controller?.abort();
  }

  private set(state: ComboState<T>) {
    this.state = state;
    this.changed(state);
  }
}

export function isField(target: EventTarget | null): target is HTMLInputElement | HTMLTextAreaElement {
  return target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement;
}

export function fieldOf(root: HTMLElement | null | undefined): HTMLInputElement | HTMLTextAreaElement | null {
  return root?.querySelector<HTMLInputElement | HTMLTextAreaElement>("input, textarea") ?? null;
}

export function fillField(field: HTMLInputElement | HTMLTextAreaElement | null, text: string) {
  if (!field) return;
  const proto = field instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(proto, "value")?.set?.call(field, text);
  field.dispatchEvent(new Event("input", { bubbles: true }));
}

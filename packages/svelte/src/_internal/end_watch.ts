export function listShape<T>(items: readonly T[], keyOf: (item: T, index: number) => string | number): string {
  const last = items.length - 1;
  return last < 0 ? "0" : `${items.length}\n${keyOf(items[0], 0)}\n${keyOf(items[last], last)}`;
}

export class EndWatch {
  private observer: IntersectionObserver | undefined;
  private target: Element | undefined;
  private visible = false;
  private pending = false;
  private shape: string | undefined;
  private idle = false;

  constructor(private readonly ask: () => void) {}

  attach(target: Element | null | undefined) {
    if ((target ?? undefined) === this.target) return;
    this.stop();
    this.target = target ?? undefined;
    if (!this.target || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver((entries) => {
      if (observer !== this.observer) return;
      this.visible = entries[entries.length - 1].isIntersecting;
      if (!this.visible) this.pending = false;
      this.check();
    });
    this.observer = observer;
    observer.observe(this.target);
  }

  update(shape: string, idle: boolean) {
    const changed = shape !== this.shape;
    const woke = idle && !this.idle;
    this.shape = shape;
    this.idle = idle;
    if (changed) this.pending = false;
    if (!(changed || woke) || !this.observer || !this.target) return;
    // An observer only reports changes, so observing again makes it report whether the sentinel is still in view.
    this.observer.unobserve(this.target);
    this.observer.observe(this.target);
  }

  more() {
    this.pending = true;
    this.ask();
  }

  stop() {
    this.observer?.disconnect();
    this.observer = undefined;
    this.target = undefined;
    this.visible = false;
  }

  private check() {
    if (!this.visible || !this.idle || this.pending) return;
    this.pending = true;
    this.ask();
  }
}

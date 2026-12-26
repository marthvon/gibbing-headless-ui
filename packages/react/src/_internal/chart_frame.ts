import { computeView, type CellMark, type ChartLayerSpec, type ChartLayerView, type ChartMark, type ChartOptions, type ChartValue, type ChartView, type LineMark, type PlacedMark } from "./chart";
import { ChartGlide } from "./chart_glide";
import { discPoint, discRead, discSpot, slotKey, type ChartAxisView, type ChartDisc } from "./chart_scale";
import type { ChartArc } from "./chart_shape";
import { observeSize, unobserveSize } from "./resize";

export type ChartActive<T = any> = { value: ChartValue | undefined; heading: string; marks: ChartMark<T>[] };
export type ChartHovered = { key: string; layer: string | null; by: "pointer" | "touch" | "key" | "pin" };
export type ChartSize = { width: number; height: number };
export type ChartRoom = ChartSize & { seen: number };
export type ChartMessages = { chart: string; point: (active: ChartActive) => string; toggle: (name: string) => string };
export type ArcMark = PlacedMark & { arc: ChartArc };
type Label = { start: number; end: number; nudge: number };
type Box = { left: number; top: number; right: number; bottom: number };

export const defaultMessages: ChartMessages = {
  chart: "chart",
  point: ({ heading, marks }) => {
    const values = marks.map(({ name, label, share }) => `${name && name !== heading ? `${name} ` : ""}${label}${share === undefined ? "" : ` (${Math.round(share * 100)}%)`}`).join(", ");
    return heading ? `${heading}: ${values}` : values;
  },
  toggle: (name) => name
};

export class Signal<T> {
  private readers = new Set<(value: T) => void>();
  constructor(private value: T) {}
  get = () => this.value;
  set(value: T) {
    if (Object.is(value, this.value)) return;
    this.value = value;
    for (const read of [...this.readers]) read(value);
  }
  subscribe = (read: (value: T) => void) => {
    this.readers.add(read);
    read(this.value);
    return () => {
      this.readers.delete(read);
    };
  };
}

function alike(a: unknown, b: unknown, deep = true): boolean {
  if (Object.is(a, b)) return true;
  if (typeof a !== "object" || typeof b !== "object" || !a || !b) return false;
  if (a instanceof Date || b instanceof Date) return a instanceof Date && b instanceof Date && +a === +b;
  if (!deep || Array.isArray(a) !== Array.isArray(b)) return false;
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every((key) => alike((a as any)[key], (b as any)[key], false));
}

function same(a: Record<string, unknown>, b: Record<string, unknown>): boolean {
  return [...new Set([...Object.keys(a), ...Object.keys(b)])].every((key) => alike(a[key], b[key]));
}

function unmoved(mark: PlacedMark, before: PlacedMark | undefined): before is PlacedMark {
  if (!before || mark === before) return !!before;
  for (const key in mark) if (key !== "row" && !alike((mark as any)[key], (before as any)[key])) return false;
  return true;
}

function sameAxis(axis: ChartAxisView, before: ChartAxisView): boolean {
  const words = ({ labels, ticks }: ChartAxisView) => labels(ticks(5)).join("|");
  return axis.discrete === before.discrete && axis.width === before.width && axis.base === before.base && alike(axis.values, before.values) && words(axis) === words(before);
}

export function reuseMarks(view: ChartView, last: ChartView): boolean {
  let still = view.layers.size === last.layers.size && view.series.length === last.series.length && view.series.every((entry, at) => alike(entry, last.series[at]));
  if (alike(view.disc, last.disc)) view.disc = last.disc;
  else still = false;
  for (const [id, layer] of view.layers) {
    const before = last.layers.get(id);
    if (!before) {
      still = false;
      continue;
    }
    if (alike(layer.disc, before.disc)) layer.disc = before.disc;
    still &&= layer.hidden === before.hidden && layer.marks.length === before.marks.length;
    if (layer.spec.kind === "rule") still &&= alike(layer.spec.x, before.spec.x) && alike(layer.spec.y, before.spec.y);
    const kept = new Map<PlacedMark, PlacedMark>();
    layer.marks.forEach((mark, at) => {
      const old = before.marks[at];
      if (!unmoved(mark, old)) still = false;
      else if (mark.row === old.row) kept.set(mark, old);
    });
    if (layer.spec.kind === "custom" || !kept.size) continue;
    const whole = kept.size === layer.marks.length && kept.size === before.marks.length;
    layer.marks = whole ? before.marks : layer.marks.map((mark) => kept.get(mark) ?? mark);
    layer.line = whole && layer.line.length === before.line.length ? before.line : layer.line.map((point) => point && ((kept.get(point) as LineMark | undefined) ?? point));
  }
  return still && sameAxis(view.x, last.x) && sameAxis(view.y, last.y);
}

export function isActive(layer: string, mark: PlacedMark, hover: ChartHovered | null): boolean {
  return !!hover && (hover.layer === null ? mark.slot === hover.key : hover.layer === layer && hover.key === mark.key);
}

export function activeOf(view: ChartView | null, hover: ChartHovered | null): ChartActive | null {
  if (!view || !hover) return null;
  const marks = [...view.layers.values()].flatMap((layer) =>
    layer.hidden || layer.spec.quiet ? [] : layer.marks.filter((mark) => isActive(layer.id, mark, hover)).map((mark) => ({ ...mark, active: true }))
  );
  if (!marks.length) return null;
  return { value: hover.layer === null && view.shared ? marks[0][view.shared] : marks[0].key, heading: marks[0].heading, marks };
}

export function fitDisc(disc: ChartDisc, { width, height }: ChartSize): Box & ChartSize {
  const scale = Math.min(width / disc.width, height / disc.height);
  const [left, top] = [(width - disc.width * scale) / 2, (height - disc.height * scale) / 2];
  return { left, top, right: width - left, bottom: height - top, width: disc.width * scale, height: disc.height * scale };
}

const LANDED = 0.55;

function landsIn(animation: Animation): number {
  if (!(animation instanceof CSSAnimation)) return 0;
  const { delay, duration, endTime } = animation.effect!.getComputedTiming();
  const end = animation.animationName.startsWith("chart_held") ? Number(delay) + Number(duration) * LANDED : Number(endTime);
  return Number.isFinite(end) ? Math.max(0, end - Number(animation.currentTime)) : 0;
}

export class ChartFrame {
  readonly view = new Signal<ChartView | null>(null);
  readonly hover = new Signal<ChartHovered | null>(null);
  readonly shown = new Signal<ChartActive | null>(null);
  readonly pointer = new Signal<{ x: number; y: number } | null>(null);
  readonly focus = new Signal<string | null>(null);
  readonly size = new Signal<ChartRoom>({ width: 0, height: 0, seen: 0 });
  readonly moves = new Signal(0);
  readonly glide = new ChartGlide();
  readonly entrance = new Signal("");
  messages = defaultMessages;
  onhover: ((active: ChartActive | null) => void) | undefined;
  onselect: ((active: ChartActive) => void) | undefined;
  onhide: ((hidden: string[], name: string, hide: boolean) => void) | undefined;
  root: HTMLElement | null = null;
  surface: HTMLElement | null = null;

  private layers = new Map<string, { spec: ChartLayerSpec; element: Element | null }>();
  private colors = new Map<string, number>();
  private options: ChartOptions = {};
  private changed = false;
  private queued = false;
  private pointed: ChartHovered | null = null;
  private pinned: ChartValue | null | undefined;
  private press: { x: number; y: number; live: boolean; hold: ReturnType<typeof setTimeout> } | null = null;
  private entering = new Set<Element>();
  private resting: ReturnType<typeof setTimeout> | undefined;
  private entered = new WeakSet<Element>();
  private stops: (() => void)[] = [];
  private order: { view: ChartView; places: { key: string; layer: string | null }[] } | null = null;

  configure(options: ChartOptions) {
    if (same(options, this.options)) return;
    this.options = options;
    this.renew();
  }

  place(id: string, spec: ChartLayerSpec, element: Element | null) {
    const last = this.layers.get(id);
    if (last && last.element === element && same(last.spec, spec)) return;
    this.layers.set(id, { spec, element });
    this.renew();
  }

  remove(id: string) {
    const element = this.element(id)!;
    this.entering.delete(element);
    this.entered.delete(element);
    if (this.layers.delete(id)) this.renew();
  }

  element(id: string): Element | null {
    return this.layers.get(id)?.element ?? null;
  }

  flush = () => {
    if (!this.changed) return;
    this.changed = false;
    const sources = [...this.layers].map(([id, { spec, element }]) => ({ id, spec, element }));
    sources.sort((a, b) => (a.element && b.element && a.element !== b.element ? (a.element.compareDocumentPosition(b.element) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1) : 0));
    const last = this.view.get();
    const view = computeView(this.options, sources, this.paint, last);
    if (!last || !reuseMarks(view, last)) this.glide.before(this.root, this.elements());
    this.view.set(view);
    this.resolve();
    if (view.empty) {
      this.entered = new WeakSet();
      this.root?.setAttribute("data-settled", "");
    } else this.enter(this.elements().filter((element) => !this.entered.has(element)));
  };

  settle = () => this.glide.after(this.root, this.elements());

  private elements(): Element[] {
    return [...this.layers.values()].flatMap(({ element }) => (element?.classList.contains("chart-axis") ? [element, element.previousElementSibling!] : element ? [element] : []));
  }

  private renew() {
    this.changed = true;
    if (this.queued || typeof document === "undefined") return;
    this.queued = true;
    queueMicrotask(() => {
      this.queued = false;
      this.flush();
    });
  }

  private paint = (name: string) => {
    if (!this.colors.has(name)) this.colors.set(name, this.colors.size + 1);
    const slot = this.colors.get(name)!;
    const key = slot > 8 ? "other" : slot;
    return { color: `var(--chart-${key})`, ink: `var(--chart-${key}-ink, var(--chart-surface, Canvas))` };
  };

  private enter(layers: readonly Element[]) {
    if (!layers.length) return;
    this.root?.removeAttribute("data-settled");
    for (const layer of layers) {
      layer.removeAttribute("data-settled");
      this.entered.add(layer);
      this.entering.add(layer);
    }
    this.watch();
  }

  private watch() {
    if (this.root?.hasAttribute("data-seen")) requestAnimationFrame(() => requestAnimationFrame(this.rest));
  }

  private rest = () => {
    const left = Math.max(0, ...[...this.entering].flatMap((layer) => layer.getAnimations({ subtree: true }).map(landsIn)));
    if (left) {
      clearTimeout(this.resting);
      this.resting = setTimeout(this.rest, left + 20);
      return;
    }
    for (const layer of this.entering) layer.setAttribute("data-settled", "");
    this.entering.clear();
    this.root?.setAttribute("data-settled", "");
  };

  start(root: HTMLElement, surface: HTMLElement) {
    this.root = root;
    this.surface = surface;
    const measure = ({ contentRect }: ResizeObserverEntry) => {
      if (!this.resize(contentRect.width, contentRect.height)) return;
      unobserveSize(surface);
      requestAnimationFrame(() => this.surface === surface && observeSize(surface, measure));
    };
    this.resize(surface.offsetWidth, surface.offsetHeight);
    observeSize(surface, measure);
    const near = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting && (entry.intersectionRatio >= 0.15 || entry.intersectionRect.height > 120))) return;
      root.setAttribute("data-seen", "");
      near.disconnect();
      this.watch();
    }, { threshold: [0, 0.05, 0.15] });
    near.observe(root);
    this.stops.push(() => unobserveSize(surface), () => near.disconnect(), () => this.release());
  }

  stop() {
    this.stops.splice(0).forEach((stop) => stop());
    clearTimeout(this.press?.hold);
    clearTimeout(this.resting);
    this.glide.stop();
    this.root = this.surface = null;
  }

  private resize(width: number, height: number): boolean {
    const last = this.size.get();
    const seen = Math.min(width, this.root?.clientWidth || width);
    if (Math.max(Math.abs(last.width - width), Math.abs(last.height - height), Math.abs(last.seen - seen)) < 1) return false;
    this.size.set({ width, height, seen });
    return true;
  }

  pin(value: ChartValue | null | undefined) {
    if (value === this.pinned || (value instanceof Date && this.pinned instanceof Date && +value === +this.pinned)) return;
    this.pinned = value;
    this.resolve();
  }

  private resolve() {
    const view = this.view.get();
    if (this.pointed && !activeOf(view, this.pointed)) this.pointed = null;
    let next = this.pointed;
    if (!next && view && this.pinned !== null && this.pinned !== undefined) {
      const key = slotKey(this.pinned);
      const layer = view.track === "shared" ? null : [...view.layers.values()].find((entry) => !entry.hidden && entry.marks.some((mark) => mark.key === key))?.id;
      const held: ChartHovered | null = layer === undefined ? null : { key, layer, by: "pin" };
      next = activeOf(view, held) && held;
    }
    this.hover.set(next);
    this.announce(view, next);
  }

  private announce(view: ChartView | null, hover: ChartHovered | null) {
    const active = activeOf(view, hover);
    if (active) this.shown.set(active);
    this.root?.toggleAttribute("data-hovering", !!hover);
    if (!this.surface || !view || view.track === "none") return;
    const stops = this.places(view);
    const at = stops.findIndex((stop) => stop.key === hover?.key && stop.layer === hover.layer);
    this.surface.setAttribute("aria-valuemin", "0");
    this.surface.setAttribute("aria-valuemax", String(Math.max(0, stops.length - 1)));
    this.surface.setAttribute("aria-valuenow", String(Math.max(0, at)));
    if (active) this.surface.setAttribute("aria-valuetext", this.messages.point(active));
    else this.surface.removeAttribute("aria-valuetext");
  }

  private set(next: ChartHovered | null) {
    if (this.pointed?.key === next?.key && this.pointed?.layer === next?.layer && this.pointed?.by === next?.by) return;
    this.pointed = next;
    this.resolve();
    this.onhover?.(activeOf(this.view.get(), next));
    if (next?.by === "touch") document.addEventListener("pointerdown", this.outside, true);
    else this.release();
  }

  clear = () => this.set(null);

  toggle(name: string) {
    const hidden = this.options.hidden ?? [];
    const hide = !hidden.includes(name);
    this.onhide?.(hide ? [...hidden, name] : hidden.filter((entry) => entry !== name), name, hide);
  }

  private release() {
    document.removeEventListener("pointerdown", this.outside, true);
  }

  private outside = (event: Event) => {
    if (!(event.target instanceof Node && this.root?.contains(event.target))) this.clear();
  };

  private places(view: ChartView): { key: string; layer: string | null }[] {
    if (this.order?.view === view) return this.order.places;
    const places = view.track === "shared"
      ? view.slots.map(({ key }) => ({ key, layer: null }))
      : [...view.layers.values()]
          .flatMap((layer) => (layer.hidden || layer.spec.quiet ? [] : layer.marks.map((mark) => ({ key: mark.key, layer: layer.id, order: mark.order }))))
          .sort((a, b) => a.order - b.order);
    this.order = { view, places };
    return places;
  }

  spot(layer: ChartLayerView, mark: PlacedMark): [number, number] {
    const { width, height } = this.size.get();
    if ("width" in mark) {
      const cell = mark as CellMark;
      return [(cell.left + cell.width / 2) * width, (cell.top + cell.height / 2) * height];
    }
    if (!layer.disc) return [mark.left * width, mark.top * height];
    const { angle, radius } = "arc" in mark ? { angle: mark.left, radius: mark.top } : discSpot(layer.disc, mark.left, mark.top);
    const [x, y] = discPoint(layer.disc, angle, radius);
    const box = fitDisc(layer.disc, { width, height });
    return [box.left + x * box.width, box.top + y * box.height];
  }

  private far(layer: ChartLayerView, mark: PlacedMark, x: number, y: number, node: Element | undefined): number {
    const { width, height } = this.size.get();
    const outside = (left: number, top: number, right: number, bottom: number) => Math.hypot(Math.max(left - x, 0, x - right), Math.max(top - y, 0, y - bottom));
    if ("arc" in mark && layer.disc) {
      const box = fitDisc(layer.disc, { width, height });
      const { angle, radius } = discRead(layer.disc, (x - box.left) / box.width, (y - box.top) / box.height);
      const { start, end, inner, outer } = (mark as ArcMark).arc;
      const turned = angle > Math.max(start, end) ? angle - 360 : angle;
      const within = turned >= Math.min(start, end) && turned <= Math.max(start, end);
      return within ? (Math.max(inner - radius, 0, radius - outer) * box.width) / layer.disc.width : Infinity;
    }
    if (layer.spec.kind === "bars" && !layer.disc) {
      if (!node || !this.surface) return Infinity;
      const [bar, plot] = [node.getBoundingClientRect(), this.surface.getBoundingClientRect()];
      return outside(bar.left - plot.left, bar.top - plot.top, bar.right - plot.left, bar.bottom - plot.top);
    }
    if ("width" in mark) {
      const cell = mark as CellMark;
      return outside(cell.left * width, cell.top * height, (cell.left + cell.width) * width, (cell.top + cell.height) * height);
    }
    const [left, top] = this.spot(layer, mark);
    return Math.max(0, Math.hypot(left - x, top - y) - mark.reach);
  }

  private find(clientX: number, clientY: number, touch: boolean): { key: string; layer: string | null } | null {
    const view = this.view.get();
    if (!view || !this.surface || view.track === "none") return null;
    const box = this.surface.getBoundingClientRect();
    const [x, y] = [clientX - box.left, clientY - box.top];
    const slack = touch ? 24 : 10;
    if (view.track === "shared" && view.shared) {
      const along = view.shared === "x";
      if (along ? x < -slack || x > box.width + slack : y < -slack || y > box.height + slack) return null;
      let at = along ? x / box.width : y / box.height;
      let turn = false;
      if (view.disc) {
        const fit = fitDisc(view.disc, box);
        const { angle, radius } = discRead(view.disc, (x - fit.left) / fit.width, (y - fit.top) / fit.height);
        if (radius > 1.3) return null;
        const low = Math.min(view.disc.start, view.disc.end);
        const share = (angle - low) / Math.abs(view.disc.end - view.disc.start);
        turn = along && Math.abs(view.disc.end - view.disc.start) >= 360;
        at = along ? (view.disc.end < view.disc.start ? 1 - share : share) : 1 - (radius / view.disc.outer - view.disc.inner) / (1 - view.disc.inner);
      }
      const gap = (slot: { at: number }) => (turn ? Math.min(Math.abs(slot.at - at), 1 - Math.abs(slot.at - at)) : Math.abs(slot.at - at));
      const slot = view.slots.reduce<(typeof view.slots)[number] | null>((best, entry) => (!best || gap(entry) < gap(best) ? entry : best), null);
      return slot && { key: slot.key, layer: null };
    }
    let best: { key: string; layer: string } | null = null;
    let least = touch ? 32 : 20;
    for (const layer of [...view.layers.values()].reverse()) {
      if (layer.hidden || layer.spec.quiet) continue;
      const nodes = layer.spec.kind === "bars" && !layer.disc ? new Map(Array.from(this.element(layer.id)?.querySelectorAll<HTMLElement>("[data-key]") ?? [], (node) => [node.dataset.key, node])) : undefined;
      for (const mark of layer.marks) {
        const distance = this.far(layer, mark, x, y, nodes?.get(mark.key));
        if (distance < least) [best, least] = [{ key: mark.key, layer: layer.id }, distance];
      }
    }
    return best;
  }

  private point(event: PointerEvent, touch: boolean) {
    const found = this.find(event.clientX, event.clientY, touch);
    this.pointer.set(found && { x: event.clientX, y: event.clientY });
    this.set(found && { ...found, by: touch ? "touch" : "pointer" });
  }

  pointerdown = (event: PointerEvent) => {
    if (event.pointerType !== "touch") return;
    clearTimeout(this.press?.hold);
    const press = { x: event.clientX, y: event.clientY, live: false, hold: setTimeout(() => ((press.live = true), this.point(event, true)), 200) };
    this.press = press;
  };

  pointermove = (event: PointerEvent) => {
    if (event.pointerType !== "touch") return this.point(event, false);
    if (!this.press) return;
    const [across, down] = [Math.abs(event.clientX - this.press.x), Math.abs(event.clientY - this.press.y)];
    this.press.live ||= across > 8 && across > down;
    if (this.press.live || down > 8) clearTimeout(this.press.hold);
    if (this.press.live) this.point(event, true);
  };

  pointerup = (event: PointerEvent) => {
    if (event.pointerType !== "touch" || !this.press) return;
    clearTimeout(this.press.hold);
    if (!this.press.live) this.point(event, true);
    this.press = null;
  };

  pointercancel = () => {
    clearTimeout(this.press?.hold);
    this.press = null;
  };

  pointerleave = (event: PointerEvent) => {
    if (event.pointerType !== "touch") this.clear();
  };

  click = () => this.select();

  private select() {
    const active = activeOf(this.view.get(), this.pointed);
    if (active) this.onselect?.(active);
  }

  focusin = () => {
    const view = this.view.get();
    if (view && !this.pointed && this.surface?.matches(":focus-visible")) this.step(view, 0, 0);
  };

  focusout = () => {
    if (this.pointed?.by === "key") this.clear();
  };

  keydown = (event: KeyboardEvent) => {
    const view = this.view.get();
    if (!view || event.target !== this.surface || event.altKey || event.ctrlKey || event.metaKey) return;
    const stops = this.places(view);
    const at = stops.findIndex((stop) => stop.key === this.pointed?.key && stop.layer === this.pointed.layer);
    const jump = Math.max(1, Math.round(stops.length / 10));
    const moves: Record<string, number> = { ArrowRight: at + 1, ArrowDown: at + 1, ArrowLeft: at - 1, ArrowUp: at - 1, PageDown: at + jump, PageUp: at - jump, Home: 0, End: stops.length - 1 };
    if (event.key in moves) this.step(view, moves[event.key], at);
    else if (event.key === "Escape" && this.pointed) this.clear();
    else if ((event.key === "Enter" || event.key === " ") && this.onselect) this.select();
    else return;
    event.preventDefault();
  };

  private step(view: ChartView, to: number, from: number) {
    const stops = this.places(view);
    const stop = stops[Math.min(stops.length - 1, Math.max(0, from < 0 && to < 0 ? 0 : to))];
    if (stop) this.set({ ...stop, by: "key" });
  }

  anchor(hover: ChartHovered, follow: boolean): Box | null {
    const view = this.view.get();
    if (!view || !this.surface) return null;
    const plot = this.surface.getBoundingClientRect();
    const pointer = this.pointer.get();
    if (follow && pointer && hover.by !== "key" && hover.by !== "pin") return { left: pointer.x, right: pointer.x, top: pointer.y, bottom: pointer.y };
    const boxes = [...view.layers.values()].flatMap((layer) => (layer.hidden || layer.spec.quiet ? [] : layer.marks.filter((mark) => isActive(layer.id, mark, hover)).map((mark) => this.box(layer, mark, plot))));
    if (!boxes.length) return null;
    const inside = (value: number, most: number) => Math.min(most, Math.max(0, value));
    return {
      left: plot.left + inside(Math.min(...boxes.map((box) => box.left)), plot.width),
      right: plot.left + inside(Math.max(...boxes.map((box) => box.right)), plot.width),
      top: plot.top + inside(Math.min(...boxes.map((box) => box.top)), plot.height),
      bottom: plot.top + inside(Math.max(...boxes.map((box) => box.bottom)), plot.height)
    };
  }

  private box(layer: ChartLayerView, mark: PlacedMark, plot: DOMRect): Box {
    const node = layer.spec.kind === "bars" && !layer.disc ? this.element(layer.id)?.querySelector(`[data-key="${CSS.escape(mark.key)}"]`) : undefined;
    if (node) {
      const boxes = [node, node.lastElementChild ?? node].map((part) => part.getBoundingClientRect());
      return {
        left: Math.min(...boxes.map(({ left }) => left)) - plot.left,
        right: Math.max(...boxes.map(({ right }) => right)) - plot.left,
        top: Math.min(...boxes.map(({ top }) => top)) - plot.top,
        bottom: Math.max(...boxes.map(({ bottom }) => bottom)) - plot.top
      };
    }
    const [x, y] = this.spot(layer, mark);
    const cell = "width" in mark ? (mark as CellMark) : undefined;
    const [wide, tall] = cell ? [(cell.width * plot.width) / 2, (cell.height * plot.height) / 2] : [mark.reach, mark.reach];
    return { left: x - wide, right: x + wide, top: y - tall, bottom: y + tall };
  }
}

export function placeTooltip(tooltip: HTMLElement, at: Box, side: "top" | "side" | "row", gap = 12, edge = 8) {
  const { offsetWidth: width, offsetHeight: height } = tooltip;
  const [wide, tall] = [document.documentElement.clientWidth, window.innerHeight];
  const clamp = (value: number, size: number, room: number) => Math.max(edge, Math.min(value, room - size - edge));
  const [right, left] = [at.right + gap + width <= wide - edge, at.left - gap - width >= edge];
  const above = at.top - gap - height >= edge;
  const up = side === "row" ? !right : (side === "top" && above) || !(right || left);
  const x = up ? clamp((at.left + at.right - width) / 2, width, wide) : right ? at.right + gap : at.left - gap - width;
  const y = !up ? clamp((at.top + at.bottom - height) / 2, height, tall) : above ? at.top - gap - height : clamp(at.bottom + gap, height, tall);
  tooltip.style.translate = `${Math.round(x)}px ${Math.round(y)}px`;
}

export function stepRoom(view: ChartView | null, step: number | undefined): { side: "x" | "y"; room: string } | null {
  if (!view || !step) return null;
  const side = view.shared ?? "x";
  const steps = view[side].discrete ? view[side].values.length : view.slots.length;
  return steps ? { side, room: `${steps * step}px` } : null;
}

export function tickValues(axis: ChartAxisView, ticks: number | readonly ChartValue[] | undefined, along: "x" | "y", { width, height, seen }: ChartRoom): ChartValue[] {
  const [length, step, most] = along === "x" ? [width, 90, seen ? (8 * width) / seen : 8] : [height, 48, 6];
  const wanted = typeof ticks === "number" ? ticks : length ? Math.max(2, Math.min(most, Math.round(length / step))) : 5;
  const values = Array.isArray(ticks) ? [...ticks] : axis.ticks(wanted, typeof ticks === "number");
  const stride = axis.discrete && typeof ticks === "number" ? Math.max(1, Math.ceil(values.length / ticks)) : 1;
  return values.filter((value, index) => index % stride === 0 && axis.at(value) > -1e-6 && axis.at(value) < 1 + 1e-6);
}

export function fitTicks(axis: HTMLElement, at: readonly number[], along: "x" | "y") {
  const ticks = Array.from(axis.children).filter((child): child is HTMLElement => child instanceof HTMLElement && child.hasAttribute("data-tick"));
  const room = (axis.closest("[data-scroll]") && along === "x" ? axis : axis.closest(".chart-frame"))?.getBoundingClientRect();
  if (!room || !ticks.length) return;
  const box = axis.getBoundingClientRect();
  const [length, before, after, gap] = along === "x" ? [box.width, room.left - box.left, room.right - box.left, 8] : [box.height, room.top - box.top, room.bottom - box.top, 0];
  const labels = ticks.map((tick, index): Label => {
    const size = along === "x" ? tick.offsetWidth : tick.offsetHeight;
    const from = at[index] * length - size / 2;
    const start = Math.max(before, Math.min(from, after - size));
    return { start, end: start + size, nudge: start - from };
  });
  const clash = (a: Label, b: Label) => Math.max(a.start, b.start) < Math.min(a.end, b.end) + gap;
  let stride = 1;
  while (stride < labels.length && labels.some((label, index) => index >= stride && index % stride === 0 && clash(label, labels[index - stride]))) stride++;
  ticks.forEach((tick, index) => {
    tick.toggleAttribute("data-skip", index % stride !== 0);
    tick.style.setProperty("--chart-nudge", `${Math.round(labels[index].nudge * 10) / 10}px`);
  });
}

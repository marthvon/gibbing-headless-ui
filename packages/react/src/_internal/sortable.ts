import type { SortableMove, SortablePlace } from "./reorder";

export type { SortableMove, SortablePlace } from "./reorder";
export type SortableAxis = "x" | "y";
export type SortableDrag = { item: unknown; key: string; from: SortablePlace; to: SortablePlace; mode: "drag" | "keyboard"; width: number; height: number; edge?: number };
export type SortableEntry<T> = { key: string; item: T; index: number; kind: "item" | "ghost" | "lifted" | "hidden"; width: number; height: number };
export type SortableMessages<T> = {
  instructions: string;
  lifted: (item: T, position: number, count: number) => string;
  moved: (item: T, position: number, count: number, list: string) => string;
  dropped: (item: T, position: number, count: number, list: string) => string;
  cancelled: (item: T, position: number, count: number) => string;
};
export type SortableList = {
  name: () => string;
  group: () => string | undefined;
  label: () => string;
  axis: () => SortableAxis;
  edge: () => number;
  root: () => HTMLElement | null;
  items: () => HTMLElement | null;
  keys: () => string[];
  itemOf: (key: string) => unknown;
  messages: () => SortableMessages<any>;
  say: (text: string) => void;
  release: (move: SortableMove<unknown>) => void;
  receive: (move: SortableMove<unknown>) => void;
};

export const GHOST = "\u0000sortable-ghost";
const CONTROLS = "a[href], button, input, select, textarea, [contenteditable]:not([contenteditable=false])";

export function defaultMessages<T>(label: (item: T) => string): SortableMessages<T> {
  return {
    instructions: "Press Space or Enter to pick up. Use the arrow keys to move, Space or Enter to drop, and Escape to cancel.",
    lifted: (item, position, count) => `Picked up ${label(item)}, position ${position} of ${count}.`,
    moved: (item, position, count, list) => `${label(item)} moved to ${list}, position ${position} of ${count}.`,
    dropped: (item, position, count, list) => `Dropped ${label(item)} in ${list}, position ${position} of ${count}.`,
    cancelled: (item, position, count) => `Cancelled. ${label(item)} is back at position ${position} of ${count}.`,
  };
}

export function preview<T>(items: readonly T[], keyOf: (item: T) => string | number, name: string, drag: SortableDrag | null): SortableEntry<T>[] {
  const entries: SortableEntry<T>[] = items.map((item, index) => ({ key: String(keyOf(item)), item, index, kind: "item", width: 0, height: 0 }));
  if (!drag || (drag.from.list !== name && drag.to.list !== name)) return entries;
  const dragged = drag.mode === "drag";
  const shown: SortableEntry<T>[] = [];
  let placed = drag.to.list !== name;
  let count = 0;
  const place = () => {
    shown.push({ key: dragged ? GHOST : drag.key, item: drag.item as T, index: count, kind: dragged ? "ghost" : "lifted", width: drag.width, height: drag.height });
    placed = true;
  };
  for (const entry of entries) {
    if (entry.key === drag.key && drag.from.list === name) {
      if (dragged) shown.push({ ...entry, kind: "hidden" });
      continue;
    }
    if (!placed && count === drag.to.index) place();
    shown.push(entry.index === count ? entry : { ...entry, index: count });
    count++;
  }
  if (!placed) place();
  return shown;
}

function indexAt(items: HTMLElement, axis: SortableAxis, x: number, y: number): number {
  let index = 0;
  for (const element of Array.from(items.children)) {
    if (!(element instanceof HTMLElement) || !element.hasAttribute("data-sortable-item") || element.hidden) continue;
    const rect = element.getBoundingClientRect();
    if (axis === "y" ? rect.top + rect.height / 2 < y : rect.left + rect.width / 2 < x) index++;
  }
  return index;
}

const OVERFLOWS = /auto|scroll|overlay/;
const STALE = 600;
type Scroller = { element: Element; rect: DOMRect; x: boolean; y: boolean };

class EdgeScroll {
  private frame = 0;
  private x = 0;
  private y = 0;
  private seen = -Infinity;
  private chain: Scroller[] = [];
  private overflow = new WeakMap<Element, [boolean, boolean]>();

  constructor(private readonly edge: () => number, private readonly scrolled: (x: number, y: number) => void) {}

  start() {
    this.stop();
    this.frame = requestAnimationFrame(this.step);
  }

  stop() {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
    this.seen = -Infinity;
    this.chain = [];
    this.overflow = new WeakMap();
  }

  track(event: DragEvent) {
    this.x = event.clientX;
    this.y = event.clientY;
    this.seen = performance.now();
    const chain: Scroller[] = [];
    for (let element = event.target instanceof Element ? event.target : null; element && element !== document.body && element !== document.documentElement; element = element.parentElement) {
      const [x, y] = this.overflows(element);
      if (x || y) chain.push({ element, rect: element.getBoundingClientRect(), x, y });
    }
    this.chain = chain;
  }

  private overflows(element: Element): [boolean, boolean] {
    let known = this.overflow.get(element);
    if (!known) {
      const style = getComputedStyle(element);
      known = [OVERFLOWS.test(style.overflowX), OVERFLOWS.test(style.overflowY)];
      this.overflow.set(element, known);
    }
    return known;
  }

  private step = () => {
    this.frame = requestAnimationFrame(this.step);
    if (performance.now() - this.seen > STALE) return;
    const edge = this.edge();
    const moved = [this.nudge("x", edge), this.nudge("y", edge)];
    if (moved[0] || moved[1]) this.scrolled(this.x, this.y);
  };

  private nudge(axis: SortableAxis, edge: number): boolean {
    const at = axis === "y" ? this.y : this.x;
    for (const { element, rect, x, y } of this.chain) {
      if (!(axis === "y" ? y : x)) continue;
      const speed = this.speed(at, axis === "y" ? rect.top : rect.left, axis === "y" ? rect.bottom : rect.right, edge);
      if (speed && this.scroll(element, axis, speed)) return true;
    }
    const speed = this.speed(at, 0, axis === "y" ? innerHeight : innerWidth, edge);
    const page = document.scrollingElement;
    return !!speed && !!page && this.scroll(page, axis, speed);
  }

  private scroll(element: Element, axis: SortableAxis, speed: number): boolean {
    const before = axis === "y" ? element.scrollTop : element.scrollLeft;
    if (axis === "y") element.scrollTop = before + speed;
    else element.scrollLeft = before + speed;
    return (axis === "y" ? element.scrollTop : element.scrollLeft) !== before;
  }

  private speed(at: number, start: number, end: number, edge: number): number {
    const zone = Math.min(edge, (end - start) / 3);
    if (zone <= 0) return 0;
    if (at < start + zone) return -Math.ceil(20 * Math.min(1, (start + zone - at) / zone));
    if (at > end - zone) return Math.ceil(20 * Math.min(1, (at - end + zone) / zone));
    return 0;
  }
}

class SortableHub {
  drag: SortableDrag | null = null;
  private claimed: Event | null = null;
  private hovered: SortableList | null = null;
  private readonly scroller = new EdgeScroll(() => this.drag?.edge ?? 48, (x, y) => this.retarget(x, y));
  private readonly listeners = new Set<() => void>();
  private readonly lists = new Set<SortableList>();

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  snapshot = () => this.drag;

  register(list: SortableList) {
    this.lists.add(list);
    return () => {
      this.lists.delete(list);
    };
  }

  set(drag: SortableDrag | null) {
    const watching = this.drag?.mode === "drag";
    this.drag = drag;
    if (drag?.mode === "drag" && !watching) {
      document.addEventListener("dragover", this.track, true);
      document.addEventListener("dragover", this.outside);
      this.scroller.start();
    }
    if (drag?.mode !== "drag" && watching) {
      document.removeEventListener("dragover", this.track, true);
      document.removeEventListener("dragover", this.outside);
      this.scroller.stop();
      this.hovered = null;
    }
    for (const listener of Array.from(this.listeners)) listener();
  }

  claim(event: Event, list: SortableList): boolean {
    if (this.claimed === event) return false;
    this.claimed = event;
    this.hovered = list;
    return true;
  }

  place(list: SortableList, x: number, y: number) {
    const drag = this.drag;
    const items = list.items();
    if (!drag || !items) return;
    const index = indexAt(items, list.axis(), x, y);
    const name = list.name();
    if (name !== drag.to.list || index !== drag.to.index) this.set({ ...drag, to: { list: name, index } });
  }

  peers(list: SortableList): SortableList[] {
    const group = list.group();
    const peers = group === undefined ? [list] : Array.from(this.lists).filter((other) => other.group() === group);
    return peers.sort((a, b) => {
      const first = a.root();
      const second = b.root();
      return first && second && first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    });
  }

  find(name: string, list: SortableList): SortableList | undefined {
    return this.peers(list).find((other) => other.name() === name);
  }

  finish(drag: SortableDrag, list: SortableList) {
    this.set(null);
    if (drag.from.list === drag.to.list && drag.from.index === drag.to.index) return;
    const source = this.find(drag.from.list, list);
    const target = this.find(drag.to.list, list);
    if (!source || !target) return;
    const move = { item: drag.item, key: drag.key, from: drag.from, to: drag.to };
    if (target !== source) target.receive(move);
    source.release(move);
  }

  private track = (event: DragEvent) => this.scroller.track(event);

  private retarget(x: number, y: number) {
    if (this.hovered) this.place(this.hovered, x, y);
  }

  private outside = (event: DragEvent) => {
    const drag = this.drag;
    if (!drag || this.claimed === event) return;
    this.hovered = null;
    if (drag.to.list !== drag.from.list || drag.to.index !== drag.from.index) this.set({ ...drag, to: drag.from });
  };
}

export const sortableHub = new SortableHub();

const STEPS: Record<SortableAxis, Record<string, number | undefined>> = { x: { ArrowLeft: -1, ArrowRight: 1 }, y: { ArrowUp: -1, ArrowDown: 1 } };

export class SortableController {
  private control = false;
  private pending: ReturnType<typeof setTimeout> | undefined;
  private source = false;

  constructor(private readonly list: SortableList) {}

  pointerdown(event: PointerEvent) {
    const handle = this.handleOf(event.target);
    const control = event.target instanceof Element ? event.target.closest(CONTROLS) : null;
    this.control = !!handle && !!control && control !== handle && handle.contains(control);
  }

  dragstart(event: DragEvent) {
    const handle = this.handleOf(event.target);
    if (!handle || handle !== event.target) return;
    const card = handle.closest<HTMLElement>("[data-sortable-item]")!;
    const key = handle.dataset.sortableHandle!;
    const index = this.list.keys().indexOf(key);
    if (this.control || sortableHub.drag || index < 0 || !event.dataTransfer) return event.preventDefault();
    const rect = card.getBoundingClientRect();
    const item = this.list.itemOf(key);
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", key);
    event.dataTransfer.setDragImage(card, event.clientX - rect.left, event.clientY - rect.top);
    const from = { list: this.list.name(), index };
    this.source = true;
    clearTimeout(this.pending);
    const edge = this.list.edge();
    this.pending = setTimeout(() => sortableHub.set({ item, key, from, to: from, mode: "drag", width: rect.width, height: rect.height, edge }));
  }

  dragover(event: DragEvent) {
    const drag = sortableHub.drag;
    const items = this.list.items();
    if (!drag || drag.mode !== "drag" || !items || !sortableHub.find(drag.from.list, this.list) || !sortableHub.claim(event, this.list)) return;
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
    sortableHub.place(this.list, event.clientX, event.clientY);
  }

  drop(event: DragEvent) {
    const drag = sortableHub.drag;
    if (!drag || drag.mode !== "drag" || !sortableHub.find(drag.from.list, this.list)) return;
    event.preventDefault();
    sortableHub.finish(drag, this.list);
  }

  dragend() {
    clearTimeout(this.pending);
    if (!this.source) return;
    this.source = false;
    if (sortableHub.drag?.mode === "drag") sortableHub.set(null);
  }

  keydown(event: KeyboardEvent) {
    const handle = this.handleOf(event.target);
    if (!handle || handle !== event.target || event.altKey || event.ctrlKey || event.metaKey) return;
    const key = handle.dataset.sortableHandle!;
    const drag = sortableHub.drag;
    if (!drag) {
      if (event.key !== " " && event.key !== "Enter") return;
      event.preventDefault();
      const keys = this.list.keys();
      const index = keys.indexOf(key);
      if (index < 0) return;
      const item = this.list.itemOf(key);
      const from = { list: this.list.name(), index };
      sortableHub.set({ item, key, from, to: from, mode: "keyboard", width: 0, height: 0 });
      this.list.say(this.list.messages().lifted(item, index + 1, keys.length));
      this.refocus(key);
      return;
    }
    if (drag.mode !== "keyboard" || drag.key !== key) return;
    const source = sortableHub.find(drag.from.list, this.list) ?? this.list;
    const target = sortableHub.find(drag.to.list, this.list) ?? this.list;
    const words = source.messages();
    const count = (list: SortableList) => list.keys().filter((other) => other !== drag.key).length + 1;
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      sortableHub.finish(drag, this.list);
      source.say(words.dropped(drag.item, drag.to.index + 1, count(target), target.label()));
      this.refocus(key);
      return;
    }
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      this.cancel(drag);
      this.refocus(key);
      return;
    }
    const vertical = target.axis() === "y";
    const step = (vertical ? STEPS.y : STEPS.x)[event.key];
    const jump = (vertical ? STEPS.x : STEPS.y)[event.key];
    const last = count(target) - 1;
    let next = target;
    let index = drag.to.index;
    if (step) index = Math.max(0, Math.min(last, index + step));
    else if (event.key === "Home") index = 0;
    else if (event.key === "End") index = last;
    else if (jump) {
      const peers = sortableHub.peers(this.list);
      const other = peers[peers.indexOf(target) + jump];
      if (!other) return event.preventDefault();
      next = other;
      index = Math.min(index, count(other) - 1);
    } else return;
    event.preventDefault();
    if (next === target && index === drag.to.index) return;
    sortableHub.set({ ...drag, to: { list: next.name(), index } });
    source.say(words.moved(drag.item, index + 1, count(next), next.label()));
    this.refocus(key);
  }

  focusout(event: FocusEvent) {
    const drag = sortableHub.drag;
    if (drag?.mode !== "keyboard") return;
    const next = event.relatedTarget;
    if (next instanceof Node) {
      if (!this.holds(next, drag)) this.cancel(drag);
      return;
    }
    requestAnimationFrame(() => {
      if (sortableHub.drag === drag && document.hasFocus() && !this.holds(document.activeElement, drag)) this.cancel(drag);
    });
  }

  stop() {
    clearTimeout(this.pending);
    const drag = sortableHub.drag;
    const name = this.list.name();
    if (drag && (this.source || drag.from.list === name || drag.to.list === name)) sortableHub.set(null);
    this.source = false;
  }

  private handleOf(target: EventTarget | null): HTMLElement | null {
    const handle = target instanceof Element ? target.closest<HTMLElement>("[data-sortable-handle]") : null;
    const card = handle?.closest<HTMLElement>("[data-sortable-item]");
    return handle && card && card.parentElement === this.list.items() ? handle : null;
  }

  private holds(node: Node | null, drag: SortableDrag): boolean {
    return node instanceof HTMLElement && node.dataset.sortableHandle === drag.key && sortableHub.peers(this.list).some((peer) => peer.items()?.contains(node));
  }

  private cancel(drag: SortableDrag) {
    const source = sortableHub.find(drag.from.list, this.list) ?? this.list;
    sortableHub.set(null);
    source.say(source.messages().cancelled(drag.item, drag.from.index + 1, source.keys().length));
  }

  private refocus(key: string) {
    requestAnimationFrame(() => {
      for (const peer of sortableHub.peers(this.list)) {
        const handle = peer.items()?.querySelector<HTMLElement>(`[data-sortable-handle="${CSS.escape(key)}"]`);
        if (handle && !handle.closest("[hidden]")) return handle.focus();
      }
    });
  }
}

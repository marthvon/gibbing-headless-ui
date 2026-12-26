import { chanceOf, inkOf, kindOf, pick, type ChartBuild, type ChartField, type ChartMark, type ChartSeries, type PlacedMark } from "./chart";
import type { ChartFrame, ChartHovered } from "./chart_frame";

export type ChartLink<L = any> = { key: string; row: L; from: ChartMark; to: ChartMark; width: number; active: boolean };

type Body = { mark: PlacedMark; x: number; y: number; vx: number; vy: number; held: boolean; links: number };
type Spring = { key: string; row: any; from: Body; to: Body; width: number };

const LENGTH = 30;
const PUSH = 60;
const EDGE = 26;
const GAP = 18;
const LABEL = 14;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));
const BEAT = 1000 / 60;

const near = (value: number) => Math.round(value * 1e5) / 1e5;

function relax(bodies: readonly Body[], springs: readonly Spring[], heat: number, wide: number) {
  for (const { from, to } of springs) {
    const [dx, dy] = [to.x + to.vx - from.x - from.vx || 0.01, to.y + to.vy - from.y - from.vy || 0.01];
    const far = Math.hypot(dx, dy);
    const give = (((far - LENGTH) / far) * heat) / Math.min(from.links, to.links);
    const lead = from.links / (from.links + to.links);
    to.vx -= dx * give * lead;
    to.vy -= dy * give * lead;
    from.vx += dx * give * (1 - lead);
    from.vy += dy * give * (1 - lead);
  }
  for (let a = 0; a < bodies.length; a++) {
    for (let b = a + 1; b < bodies.length; b++) {
      const [one, two] = [bodies[a], bodies[b]];
      const [dx, dy] = [two.x - one.x || (a - b) * 0.01, two.y - one.y || 0.01];
      const force = (PUSH * heat) / Math.max(dx * dx + dy * dy, 4);
      one.vx -= dx * force;
      one.vy -= dy * force;
      two.vx += dx * force;
      two.vy += dy * force;
    }
  }
  for (const body of bodies) {
    body.vx = (body.vx - (body.x * 0.08 * heat) / wide) * 0.6;
    body.vy = (body.vy - body.y * 0.08 * heat * wide) * 0.6;
    if (body.held) body.vx = body.vy = 0;
    body.x += body.vx;
    body.y += body.vy;
  }
}

function separate(bodies: readonly Body[], scale: number, under: number) {
  for (let a = 0; a < bodies.length; a++) {
    for (let b = a + 1; b < bodies.length; b++) {
      const [one, two] = [bodies[a], bodies[b]];
      const room = one.mark.reach + two.mark.reach + GAP;
      const squash = room / (room + under);
      const [dx, dy] = [two.x - one.x || 0.01, (two.y - one.y || 0.01) * squash];
      const far = Math.hypot(dx, dy);
      const over = room / scale - far;
      if (over <= 0) continue;
      const share = one.held || two.held ? 1 : 0.5;
      const [x, y] = [(dx / far) * over * share, ((dy / far) * over * share) / squash];
      if (!one.held) Object.assign(one, { x: one.x - x, y: one.y - y });
      if (!two.held) Object.assign(two, { x: two.x + x, y: two.y + y });
    }
  }
}

const endsOf = ({ from, to }: Pick<ChartLink, "from" | "to">) => [from, to] as PlacedMark[];

export function lineEnds(link: Pick<ChartLink, "from" | "to">): Record<"x1" | "y1" | "x2" | "y2", string> {
  const [start, end] = endsOf(link);
  return { x1: `${near(start.left * 100)}%`, y1: `${near(start.top * 100)}%`, x2: `${near(end.left * 100)}%`, y2: `${near(end.top * 100)}%` };
}

export function stripStyle(link: Pick<ChartLink, "from" | "to">): Record<string, number> {
  const [start, end] = endsOf(link);
  return { "--chart-left": near(start.left), "--chart-top": near(start.top), "--chart-run": near(end.left - start.left), "--chart-rise": near(end.top - start.top) };
}

export class NetworkMotion {
  private bodies = new Map<string, Body>();
  private springs: Spring[] = [];
  private shape = "";
  private fit = { scale: 1, left: 0, top: 0, width: 600, height: 300 };
  private heat = 0;
  private frame = 0;
  private past = 0;
  private under = 0;

  constructor(private chart: ChartFrame, private layer: () => Element | null | undefined) {}

  build = ({ spec, cells, shared, text, paint, hidden }: ChartBuild) => {
    const { links = [], source = "source", target = "target", weight } = spec as unknown as { links?: readonly any[]; source?: ChartField<any>; target?: ChartField<any>; weight?: ChartField<any, number> };
    const [small, large] = [spec.low ?? 10, spec.high ?? 36];
    const amounts = cells.map((cell) => Math.abs(Number(pick(spec.value, cell.row, cell.index))) || 0);
    const most = Math.max(0, ...amounts);
    const series = new Map<string, ChartSeries>();
    const [old, bodies] = [this.bodies, new Map<string, Body>()];
    cells.forEach((cell, at) => {
      const key = String(cell[shared].to ?? cell.index);
      const name = spec.colorBy ? kindOf(spec, cell.row, cell.index) : (spec.name ?? "");
      const own = typeof spec.color === "function" ? spec.color(cell.row, cell.index) : spec.color;
      const tone = own ? { color: own, ink: inkOf(own) } : paint(name);
      if (name && !series.has(name)) series.set(name, { name, color: tone.color, mark: "dots", hidden: hidden.has(name) });
      if (bodies.has(key) || hidden.has(name)) return;
      const spread = 10 * Math.sqrt(0.5 + at);
      const last = old.get(key);
      const mark: PlacedMark = {
        key,
        row: cell.row,
        index: cell.index,
        name,
        series: name,
        ...tone,
        heading: key,
        x: cell.x.to ?? undefined,
        y: cell.y.to ?? undefined,
        value: spec.value ? amounts[at] : key,
        label: spec.value ? text(amounts[at]) : key,
        share: undefined,
        negative: false,
        active: false,
        slot: null,
        left: last?.mark.left ?? 0.5,
        top: last?.mark.top ?? 0.5,
        order: cells.length > 1 ? at / (cells.length - 1) : 0,
        chance: chanceOf(cell.index),
        reach: (spec.value ? Math.max(small, most ? Math.sqrt(amounts[at] / most) * large : 0) : small) / 2
      };
      bodies.set(key, { x: spread * Math.cos(at * GOLDEN), y: spread * Math.sin(at * GOLDEN), vx: 0, vy: 0, held: false, ...last, mark, links: 0 });
    });
    const weights = links.map((link, at) => Math.abs(Number(pick(weight, link, at))) || 0);
    const heaviest = Math.max(0, ...weights);
    const springs = links.flatMap((row, at): Spring[] => {
      const [from, to] = [bodies.get(String(pick(source, row, at))), bodies.get(String(pick(target, row, at)))];
      if (!from || !to || from === to) return [];
      from.links++;
      to.links++;
      return [{ key: `${from.mark.key}>${to.mark.key}>${at}`, row, from, to, width: heaviest ? 1 + (weights[at] / heaviest) * 4 : 1.25 }];
    });
    this.under = spec.labelled ? LABEL : 0;
    const shape = [this.under, ...bodies.keys(), "", ...springs.map(({ key }) => key)].join("|");
    const known = this.bodies.size > 0;
    this.bodies = bodies;
    this.springs = springs;
    if (shape !== this.shape) {
      this.shape = shape;
      for (const [key, body] of bodies) if (known && !old.has(key)) this.welcome(body);
      if (known && !matchMedia("(prefers-reduced-motion: reduce)").matches) this.warm(0.6);
      else this.settle();
    }
    return { marks: [...bodies.values()].map(({ mark }) => mark), series: [...series.values()] };
  };

  private wide() {
    return Math.min(3, Math.max(0.4, this.fit.width / this.fit.height));
  }

  private welcome(body: Body) {
    const near = this.springs.flatMap(({ from, to }) => (from === body ? [to] : to === body ? [from] : []));
    if (!near.length) return;
    body.x = near.reduce((sum, { x }) => sum + x, 0) / near.length + 4;
    body.y = near.reduce((sum, { y }) => sum + y, 0) / near.length + 4;
  }

  private settle() {
    const bodies = [...this.bodies.values()];
    const { width, height } = this.chart.size.get();
    this.fit = { ...this.fit, width: width || 600, height: height || 300 };
    const rounds = bodies.length > 200 ? 120 : 300;
    for (let round = 0, heat = 1; round < rounds; round++, heat *= 1 - 7 / rounds) relax(bodies, this.springs, heat, this.wide());
    for (let round = 0; round < 3; round++) {
      this.zoom(bodies);
      for (let pass = 0; pass < 20; pass++) separate(bodies, this.fit.scale, this.under);
    }
    this.zoom(bodies);
    this.write();
  }

  private zoom(bodies: readonly Body[]) {
    const { width, height } = this.fit;
    const ends = (values: number[]) => [Math.min(...values, 0), Math.max(...values, 0)];
    const [[left, right], [top, bottom]] = [ends(bodies.map(({ x }) => x)), ends(bodies.map(({ y }) => y))];
    const scale = Math.max(0.1, Math.min(4, (width - EDGE * 2) / (right - left || 1), (height - EDGE * 2 - this.under) / (bottom - top || 1)));
    this.fit = { width, height, scale, left: width / 2 - ((left + right) / 2) * scale, top: (height - this.under) / 2 - ((top + bottom) / 2) * scale };
  }

  private write() {
    const { scale, left, top, width, height } = this.fit;
    for (const { mark, x, y } of this.bodies.values()) {
      mark.left = Math.min(1 - EDGE / 2 / width, Math.max(EDGE / 2 / width, (x * scale + left) / width));
      mark.top = Math.min(1 - (EDGE / 2 + this.under) / height, Math.max(EDGE / 2 / height, (y * scale + top) / height));
    }
  }

  private warm(heat: number) {
    this.heat = Math.max(this.heat, heat);
    if (this.frame) return;
    this.past = performance.now();
    this.frame = requestAnimationFrame(this.step);
  }

  private step = (now: number) => {
    const beats = Math.min(3, Math.floor((now - this.past) / BEAT + 0.1));
    if (beats > 0) {
      this.past = beats < 3 ? this.past + beats * BEAT : now;
      const bodies = [...this.bodies.values()];
      for (let beat = 0; beat < beats; beat++, this.heat *= 0.97) relax(bodies, this.springs, this.heat, this.wide());
      separate(bodies, this.fit.scale, this.under);
      this.write();
    }
    const moving = this.heat > 0.01;
    if (beats > 0 || !moving) this.draw(moving);
    this.frame = moving ? requestAnimationFrame(this.step) : 0;
    if (!moving) this.heat = 0;
  };

  private draw(moving: boolean) {
    const layer = this.layer();
    if (!layer) return;
    const { width, height } = this.chart.size.get();
    const write = ({ style }: HTMLElement, now: Record<string, string>, rest: Record<string, string | number>) => {
      for (const [name, value] of Object.entries(moving ? now : rest)) style.setProperty(name, String(value));
      if (!moving) for (const name of Object.keys(now)) style.removeProperty(name);
    };
    for (const node of Array.from(layer.querySelectorAll<HTMLElement>(":scope > .chart-node"))) {
      const mark = this.bodies.get(node.dataset.key ?? "")?.mark;
      if (mark) write(node, { translate: `${near(mark.left * width)}px ${near(mark.top * height)}px` }, { "--chart-left": near(mark.left), "--chart-top": near(mark.top) });
    }
    layer.querySelectorAll<HTMLElement | SVGElement>(":scope > .chart-links > *").forEach((node, index) => {
      const spring = this.springs[index];
      if (!spring) return;
      const link = { from: spring.from.mark, to: spring.to.mark };
      if (node instanceof SVGElement) {
        for (const [name, value] of Object.entries(lineEnds(link))) node.setAttribute(name, value);
        return;
      }
      const [run, rise] = [(link.to.left - link.from.left) * width, (link.to.top - link.from.top) * height];
      write(node, { width: `${near(Math.hypot(run, rise))}px`, transform: `translate(${near(link.from.left * width)}px, ${near(link.from.top * height)}px) rotate(${near(Math.atan2(rise, run))}rad) translateY(-50%)` }, stripStyle(link));
    });
    this.chart.moves.set(this.chart.moves.get() + 1);
  }

  hold(key: string, left: number, top: number) {
    const body = this.bodies.get(key);
    if (!body) return;
    const { fit } = this;
    Object.assign(body, { held: true, x: (left * fit.width - fit.left) / fit.scale, y: (top * fit.height - fit.top) / fit.scale });
    this.warm(0.35);
  }

  release(key: string) {
    const body = this.bodies.get(key);
    if (body) body.held = false;
  }

  links(hover: ChartHovered | null, layer: string): ChartLink[] {
    return this.springs.map(({ key, row, from, to, width }) => ({
      key,
      row,
      from: from.mark,
      to: to.mark,
      width,
      active: hover?.layer === layer && (hover.key === from.mark.key || hover.key === to.mark.key)
    }));
  }

  stop() {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
  }
}

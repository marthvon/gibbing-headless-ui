import { memo, useEffect, useState, type ReactNode } from "react";
import Chart, { type ChartActive, type ChartValue } from "@marthvon/gibbing-headless-ui/chart";
import ChartAxis from "@marthvon/gibbing-headless-ui/extensions/chart_axis";
import ChartBars from "@marthvon/gibbing-headless-ui/extensions/chart_bars";
import ChartCells from "@marthvon/gibbing-headless-ui/extensions/chart_cells";
import ChartDots from "@marthvon/gibbing-headless-ui/extensions/chart_dots";
import ChartLayer from "@marthvon/gibbing-headless-ui/extensions/chart_layer";
import ChartLegend from "@marthvon/gibbing-headless-ui/extensions/chart_legend";
import ChartLine from "@marthvon/gibbing-headless-ui/extensions/chart_line";
import ChartNetwork from "@marthvon/gibbing-headless-ui/extensions/chart_network";
import ChartPie from "@marthvon/gibbing-headless-ui/extensions/chart_pie";
import ChartRule from "@marthvon/gibbing-headless-ui/extensions/chart_rule";
import ChartTooltip from "@marthvon/gibbing-headless-ui/extensions/chart_tooltip";
import ChartTreemap from "@marthvon/gibbing-headless-ui/extensions/chart_treemap";
import DualSlider from "@marthvon/gibbing-headless-ui/dual_slider";
import {
  ChartArea, ChartBarPreset, ChartCursor, ChartHover, ChartLegendPreset, ChartPalette, ChartSide, ChartTooltipPreset, ChartTransition
} from "@marthvon/gibbing-headless-ui/presets.client";
import {
  AGES, CALLS, CHANGES, COMMITS, COUNTRIES, DAYS, DEVICES, EVENTS, FILES, FORECAST, GENRES, GOALS, HALF, HOURS, LISTENING, MONTHS, PAIRS, PHONES, PLANS, PRICES, REASONS, RINGS, RUNNERS, SCORES, SENSOR, SERVICES, SPENDING, STAFF,
  STAGES, TASKS, WEATHER, money, percent, readings
} from "../../charts";
import { Demo, Variant } from "./Demo";

const HUES = ChartPalette.HUES;
const LEFT = <ChartAxis />;
const BOTTOM = <ChartAxis side={ChartSide.BOTTOM} />;
const TRANSITIONS: [ChartTransition, string][] = [
  [ChartTransition.RISE, "RISE"], [ChartTransition.DROP, "DROP"], [ChartTransition.FROM_LEFT, "FROM_LEFT"], [ChartTransition.FROM_RIGHT, "FROM_RIGHT"], [ChartTransition.TRACE, "TRACE"], [ChartTransition.TRACE_BACK, "TRACE_BACK"],
  [ChartTransition.SPREAD, "SPREAD"], [ChartTransition.SCATTER, "SCATTER"], [ChartTransition.SPRING, "SPRING"], [ChartTransition.FADE, "FADE"], [ChartTransition.NONE, "NONE"]
];
const HOVERS: [ChartHover, string][] = [[ChartHover.DIM, "DIM"], [ChartHover.LIFT, "LIFT"], [ChartHover.SPOTLIGHT, "SPOTLIGHT"], [ChartHover.NONE, "NONE"]];
const CURSORS: [ChartCursor, string][] = [[ChartCursor.BAND, "BAND"], [ChartCursor.LINE, "LINE"], [ChartCursor.CROSS, "CROSS"], [ChartCursor.NONE, "NONE"]];
const TOOLTIPS: [ChartTooltipPreset, string][] = [[ChartTooltipPreset.TOP, "TOP"], [ChartTooltipPreset.SIDE, "SIDE"], [ChartTooltipPreset.FOLLOW, "FOLLOW"]];
const TILES: [string, "sales" | "visits" | "fees", string][] = [["Sales", "sales", "text-emerald-700"], ["Visits", "visits", "text-indigo-700"], ["Fees", "fees", "text-rose-700"]];
const DEVICE_TONES: Record<string, string> = { Phone: "var(--chart-1)", Laptop: "var(--chart-2)", Tablet: "var(--chart-3)", TV: "var(--chart-4)", Watch: "var(--chart-5)" };

function Board({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,22rem),1fr))] gap-x-8 gap-y-10 [--chart-surface:white]">{children}</div>;
}

function Picks<T extends string>({ label, options, value, onPick }: { label: string; options: readonly (readonly [T, string])[]; value: T; onPick: (value: T) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5" role="group" aria-label={label}>
      {options.map(([option, name]) => (
        <button key={name} type="button" aria-pressed={option === value} onClick={() => onPick(option)}
          className="rounded-md border border-zinc-300 px-2.5 py-1 text-xs aria-pressed:border-zinc-900 aria-pressed:bg-zinc-900 aria-pressed:text-white">{name}</button>
      ))}
    </div>
  );
}

function Transitions() {
  const [transition, setTransition] = useState(ChartTransition.TRACE);
  const [run, setRun] = useState(0);
  const sample = { transition, palette: HUES, className: "h-36" };

  return (
    <Variant className="col-span-full" caption="Eleven entrances, on the whole chart or on one layer · press one to play it again · charts wait until they scroll into view, and stand still when the reader asks for less motion">
      <Picks label="Transition" options={TRANSITIONS} value={transition} onPick={(next) => { setTransition(next); setRun(run + 1); }} />
      <div key={run} className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
        <Chart {...sample} label="Sales by month" data={MONTHS} x="month" y="sales"><ChartLine dots="always" /></Chart>
        <Chart {...sample} label="Sales and costs by month" data={MONTHS} x="month"><ChartLine y="sales" area={ChartArea.TINT} curve="smooth" /><ChartLine y="costs" area={ChartArea.TINT} curve="smooth" /></Chart>
        <Chart {...sample} label="Profit by month" data={MONTHS} x="month" y="profit"><ChartBars /><ChartRule y={0} /></Chart>
        <Chart {...sample} label="Returns by reason" data={REASONS} y="reason" x="count"><ChartBars /></Chart>
        <Chart {...sample} label="Training and pace" data={RUNNERS} x="training" y="pace"><ChartDots /></Chart>
        <Chart {...sample} label="Orders by hour" data={HOURS} x="hour" y="day"><ChartCells value="orders" /></Chart>
        <Chart {...sample} label="Devices" data={DEVICES} x="device" y="share"><ChartPie inner={0.6} /></Chart>
        <Chart {...sample} label="Plans compared" data={PLANS} x="quality" polar yDomain={[0, 100]}><ChartAxis ticks={3} tick={() => null} /><ChartLine y="team" area={ChartArea.TINT} dots="always" /></Chart>
      </div>
    </Variant>
  );
}

function Hovers() {
  const [hover, setHover] = useState(ChartHover.DIM);
  const [cursor, setCursor] = useState(ChartCursor.BAND);
  const [place, setPlace] = useState(ChartTooltipPreset.TOP);
  const look = { hover, cursor, palette: HUES, className: "h-48" };
  const tooltip = <ChartTooltip preset={place} />;

  return (
    <Variant className="col-span-full" caption="hover styles the marks, cursor draws the guide and the tooltip's preset places the card · works with a mouse, a finger or the arrow keys">
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        <Picks label="Hover" options={HOVERS} value={hover} onPick={setHover} />
        <Picks label="Cursor" options={CURSORS} value={cursor} onPick={setCursor} />
        <Picks label="Tooltip" options={TOOLTIPS} value={place} onPick={setPlace} />
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,14rem),1fr))] gap-6">
        <Chart {...look} label="Sales and costs" data={HALF} x="month">{BOTTOM}<ChartBars y="sales" name="Sales" /><ChartBars y="costs" name="Costs" />{tooltip}</Chart>
        <Chart {...look} label="Sales and costs over the year" data={MONTHS} x="month">{BOTTOM}<ChartLine y="sales" name="Sales" /><ChartLine y="costs" name="Costs" />{tooltip}</Chart>
        <Chart {...look} label="Training and pace" data={RUNNERS} x="training" y="pace">{BOTTOM}<ChartDots colorBy="club" />{tooltip}</Chart>
      </div>
    </Variant>
  );
}

function Synced() {
  const [month, setMonth] = useState<ChartValue | null>(null);
  const follow = (active: ChartActive | null) => setMonth(active?.value ?? null);

  return (
    <Variant caption="Two charts, one pointer: pass onHover's value to the other chart's active · for two units, this reads better than two scales on one chart">
      <Chart label="Sales by month" data={MONTHS} x="month" y="sales" yFormat={money} palette={HUES} active={month} onHover={follow} padding={0.5} className="h-36"><ChartAxis className="w-12" /><ChartLine area={ChartArea.TINT} /><ChartTooltip /></Chart>
      <Chart label="Visits by month" data={MONTHS} x="month" y="visits" palette={HUES} active={month} onHover={follow} className="h-36"><ChartAxis className="w-12" />{BOTTOM}<ChartBars color="var(--chart-3)" /><ChartTooltip /></Chart>
    </Variant>
  );
}

function Zoom() {
  const [[first, last], setRange] = useState([0, DAYS.length - 1]);

  return (
    <Variant caption="Zoom: a DualSlider drives xDomain, and the marks glide to their new places">
      <Chart label="Visits by day" data={DAYS} x="day" y="visits" xDomain={[DAYS[first].day, DAYS[last].day]} palette={HUES} transition={ChartTransition.TRACE} className="h-52">{LEFT}{BOTTOM}<ChartLine area={ChartArea.FADE} /><ChartTooltip /></Chart>
      <div>
        <Chart label="All 120 days" data={DAYS} x="day" y="visits" tracking="none" className="h-8 text-zinc-400 [--chart-inset:0]"><ChartLine /></Chart>
        <DualSlider label="Days shown" formId="demo-chart-zoom" max={DAYS.length - 1} onChange={(range) => setRange(String(range).split(",").map(Number) as [number, number])} />
      </div>
    </Variant>
  );
}

function Live() {
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setStep((at) => at + 1), 1400);
    return () => clearInterval(timer);
  }, [running]);

  return (
    <Variant caption="Live data: pass new rows and every mark moves to its new place · rows keep their identity through x, or through itemKey">
      <button type="button" aria-pressed={running} onClick={() => setRunning(!running)} className="w-fit rounded-md border border-zinc-300 px-2.5 py-1 text-xs aria-pressed:border-zinc-900 aria-pressed:bg-zinc-900 aria-pressed:text-white">{running ? "Pause" : "Start"}</button>
      <Chart label="Load and memory" data={readings(step)} x="second" yDomain={[0, 100]} yFormat={(value) => `${value}%`} palette={HUES} className="h-52">{LEFT}{BOTTOM}<ChartLegend /><ChartBars y="load" name="Load" /><ChartLine y="memory" name="Memory" /><ChartTooltip /></Chart>
    </Variant>
  );
}

export default memo(function Charts() {
  return (
    <>
      <Demo name="Chart">
        <Board>
          <Variant caption="Overlaid: bars, a line, an area, a goal and a period are layers in one Chart, painted in the order you write them · press a name in the legend to hide it">
            <Chart label="Sales, costs and profit" data={MONTHS} x="month" yFormat={money} palette={HUES}>
              {LEFT}{BOTTOM}
              <ChartLegend toggle />
              <ChartRule x={["Jun", "Aug"]} label="Summer" />
              <ChartBars y="sales" name="Sales" />
              <ChartLine y="profit" name="Profit" area={ChartArea.TINT} curve="smooth" />
              <ChartLine y="costs" name="Costs" dots="always" />
              <ChartRule y={90} label="Goal" labelAt="start" />
              <ChartTooltip />
            </Chart>
          </Variant>
          <Synced />
          <Transitions />
          <Hovers />
          <Variant caption="Anything on hover: the tooltip takes your own markup, here a card that holds another chart">
            <Chart label="Devices" data={DEVICES} x="device" y="share" yFormat={(value) => `${value}%`} palette={HUES}>
              {LEFT}{BOTTOM}
              <ChartBars colorBy="device" />
              <ChartTooltip>{({ heading, marks: [mark] }) => (
                <div className="flex w-52 flex-col gap-2">
                  <p className="flex items-baseline justify-between"><b className="text-lg">{mark.label}</b><span className="text-zinc-500">{heading}</span></p>
                  <Chart label={`${heading} by system`} data={PHONES.filter((row) => row.device === heading)} y="system" x="share" xDomain={[0, 54]} palette={HUES} tracking="none" minStep={24} className="[--chart-height:0] [--chart-inset:0]">
                    {LEFT}<ChartBars color={mark.color} label />
                  </Chart>
                </div>
              )}</ChartTooltip>
            </Chart>
          </Variant>
          <Variant caption="Your own layer: ChartLayer hands you the scales, so any markup can sit on a data point">
            <Chart label="Sales by month" data={MONTHS} x="month" y="sales" yFormat={money} yDomain={[0, 140]} palette={HUES} transition={ChartTransition.TRACE}>
              {LEFT}{BOTTOM}
              <ChartLine curve="smooth" />
              <ChartLayer>{({ x, y }) => (
                <div className="absolute flex -translate-x-1/2 -translate-y-full flex-col items-center" style={{ left: `${x("Jul") * 100}%`, top: `${y(72) * 100}%` }}>
                  <span className="rounded-lg bg-zinc-900 px-2.5 py-1.5 text-xs whitespace-nowrap text-white">New shop opens</span>
                  <span className="h-8 w-px bg-zinc-900" />
                  <span className="-mb-1 size-2 rounded-full bg-zinc-900" />
                </div>
              )}</ChartLayer>
              <ChartTooltip />
            </Chart>
          </Variant>
          <Zoom />
          <Live />
          <Variant caption="minStep={30}: 60 days keep a finger's width each, the chart scrolls sideways and the axis stays in view · shown at phone width">
            <div className="w-80 max-w-full rounded-3xl border border-zinc-300 p-3">
              <Chart label="Visits by day" data={DAYS.slice(0, 60)} x="day" y="visits" minStep={30} palette={HUES}>{LEFT}{BOTTOM}<ChartBars /><ChartTooltip /></Chart>
            </div>
          </Variant>
          <Variant caption="The default palette is shades of the text colour, so a sparkline takes its tone from a text class">
            <div className="grid grid-cols-3 gap-3">
              {TILES.map(([name, field, tone]) => (
                <div key={name} className="min-w-0 rounded-xl border border-zinc-200 p-3">
                  <p className="text-xs text-zinc-500">{name}</p>
                  <p className="text-lg font-semibold">{MONTHS[11][field].toLocaleString("en")}</p>
                  <Chart label={`${name} by month`} data={MONTHS} x="month" y={field} className={`h-12 [--chart-inset:0.25rem_0] ${tone}`}><ChartLine area={ChartArea.FADE} /></Chart>
                </div>
              ))}
            </div>
            <Chart label="Returns" data={[]} x="month" y="sales" empty="No returns this month" className="h-32">{LEFT}{BOTTOM}<ChartBars /></Chart>
          </Variant>
        </Board>
      </Demo>

      <Demo name="ChartBars">
        <Board>
          <Variant caption="Bar chart: label writes each value at the end of its bar"><Chart label="Sales by month" data={MONTHS} x="month" y="sales">{LEFT}{BOTTOM}<ChartBars label /><ChartTooltip /></Chart></Variant>
          <Variant caption="Grouped bars: one ChartBars for each series"><Chart label="Sales and costs" data={HALF} x="month" yFormat={money} palette={HUES}>{LEFT}{BOTTOM}<ChartLegend toggle /><ChartBars y="sales" name="Sales" /><ChartBars y="costs" name="Costs" /><ChartTooltip /></Chart></Variant>
          <Variant caption="Stacked bars: stack"><Chart label="Where the money goes" data={MONTHS} x="month" yFormat={money} palette={HUES}>{LEFT}{BOTTOM}<ChartLegend toggle />{SPENDING.map(([field, name]) => <ChartBars key={field} y={field} name={name} stack />)}<ChartTooltip /></Chart></Variant>
          <Variant caption={'Shares of a whole: stacking="share", with the months on y so the bars lie down'}><Chart label="Shares by month" data={HALF} y="month" stacking="share" palette={HUES}>{LEFT}{BOTTOM}<ChartLegend toggle />{SPENDING.map(([field, name]) => <ChartBars key={field} x={field} name={name} stack label={(bar) => percent(bar.share)} />)}<ChartTooltip /></Chart></Variant>
          <Variant caption="Negative bars hang from zero · color can depend on the row"><Chart label="Profit by month" data={MONTHS} x="month" y="profit" palette={HUES}>{LEFT}{BOTTOM}<ChartBars color={(row) => (row.profit < 0 ? "var(--chart-8)" : "var(--chart-1)")} label /><ChartTooltip /></Chart></Variant>
          <Variant caption="Discrete bars: colorBy gives each value its own colour, legend entry and toggle"><Chart label="Devices" data={DEVICES} x="device" y="share" yFormat={(value) => `${value}%`} palette={HUES}>{LEFT}{BOTTOM}<ChartBars colorBy="device" label /><ChartTooltip /></Chart></Variant>
          <Variant caption="Horizontal bars: put the categories on y · long names wrap"><Chart label="Returns by reason" data={REASONS} y="reason" x="count">{LEFT}<ChartBars label /><ChartTooltip /></Chart></Variant>
          <Variant caption="barClass and bar: your own classes on the default bar, or your own element in its place">
            <Chart label="Sales by month" data={MONTHS} x="month" y="sales" className="h-32">{BOTTOM}<ChartBars barClass={(bar) => (bar.row.month === "Dec" ? "bg-emerald-600" : "bg-zinc-300")} label={(bar) => (bar.row.month === "Dec" ? "Best" : null)} /></Chart>
            <Chart label="Sales by month" data={MONTHS} x="month" y="sales" className="h-32">{BOTTOM}<ChartBars bar={() => <div className="size-full rounded-t-lg bg-linear-to-t from-indigo-600 to-fuchsia-400" />} /><ChartTooltip /></Chart>
          </Variant>
          <Variant caption={'Gantt chart: x={["start", "end"]} gives each bar two ends'}><Chart label="Release plan" data={TASKS} y="task" x={["start", "end"]} palette={HUES}>{LEFT}{BOTTOM}<ChartLegend toggle /><ChartBars colorBy="who" label={(bar) => bar.row.who} labelAt="middle" /><ChartRule x="2026-04-17" label="Today" /><ChartTooltip /></Chart></Variant>
          <Variant caption={'Funnel chart: stacking="center" and the TAPER preset'}><Chart label="From visit to purchase" data={STAGES} y="stage" x="people" stacking="center" padding={0.04}>{LEFT}<ChartBars stack preset={ChartBarPreset.TAPER} label /><ChartTooltip /></Chart></Variant>
          <Variant caption="Bullet chart: five overlaid layers of different size, with a TICK for the target">
            <Chart label="Goals" data={GOALS} y="goal" className="h-44">
              {LEFT}{BOTTOM}
              <ChartBars x="good" overlay quiet preset={ChartBarPreset.SQUARE} color="var(--color-zinc-100)" />
              <ChartBars x="fair" overlay quiet preset={ChartBarPreset.SQUARE} color="var(--color-zinc-200)" />
              <ChartBars x="poor" overlay quiet preset={ChartBarPreset.SQUARE} color="var(--color-zinc-300)" />
              <ChartBars x="actual" overlay size={0.35} />
              <ChartBars x="target" overlay size={0.7} preset={ChartBarPreset.TICK} color="var(--color-red-600)" />
              <ChartTooltip />
            </Chart>
          </Variant>
          <Variant caption={'Histogram: x={["from", "to"]} makes each bar as wide as its range'}><Chart label="Visitors by age" data={AGES} x={["from", "to"]} y="people">{LEFT}{BOTTOM}<ChartBars label /><ChartTooltip /></Chart></Variant>
          <Variant caption="Range bars: y takes a low and a high, with the PILL preset"><Chart label="This week's weather" data={WEATHER} x="day" y={["low", "high"]} yFormat={(value) => `${value}°`} palette={HUES}>{LEFT}{BOTTOM}<ChartBars preset={ChartBarPreset.PILL} size={0.5} color="var(--chart-2)" /><ChartTooltip /></Chart></Variant>
          <Variant caption="Price chart: thin low-to-high bars behind open-to-close ones">
            <Chart label="Share price" data={PRICES} x="day" yFormat={(value) => `$${value}`} palette={HUES}>
              {LEFT}{BOTTOM}
              <ChartBars y={["low", "high"]} overlay quiet size={0.1} preset={ChartBarPreset.SQUARE} color="var(--color-zinc-400)" />
              <ChartBars y={["open", "close"]} overlay size={0.7} preset={ChartBarPreset.SQUARE} color={(row) => (row.close < row.open ? "var(--chart-8)" : "var(--chart-6)")} />
              <ChartTooltip />
            </Chart>
          </Variant>
          <Variant caption="Rose chart: the same bars with polar"><Chart label="Sales by month" data={MONTHS} x="month" y="sales" polar={{ inner: 0.2 }} palette={HUES}>{BOTTOM}<ChartBars /><ChartTooltip /></Chart></Variant>
          <Variant caption="Activity rings: polar, the categories on y, track and the PILL preset"><Chart label="Activity" data={RINGS} y="ring" x="done" xDomain={[0, 1]} xFormat={(value) => percent(Number(value))} polar={{ inner: 0.4 }} palette={HUES}><ChartBars colorBy="ring" track preset={ChartBarPreset.PILL} /><ChartLegend preset={ChartLegendPreset.RIGHT} /><ChartTooltip /></Chart></Variant>
        </Board>
      </Demo>

      <Demo name="ChartCells">
        <Board>
          <Variant caption="Heat map: value sets the heat, and the cells warm up from the neutral tone"><Chart label="Orders by hour" data={HOURS} x="hour" y="day" palette={HUES}>{LEFT}{BOTTOM}<ChartLegend preset={ChartLegendPreset.BOTTOM} /><ChartCells value="orders" /><ChartTooltip /></Chart></Variant>
          <Variant caption="middle={0}: two colours that part at zero"><Chart label="Change by region" data={CHANGES} x="month" y="region" palette={HUES}>{LEFT}{BOTTOM}<ChartLegend preset={ChartLegendPreset.BOTTOM} /><ChartCells value="change" middle={0} label={(cell) => `${Number(cell.value) > 0 ? "+" : ""}${cell.value}%`} /><ChartTooltip /></Chart></Variant>
          <Variant className="col-span-full" caption="cell: your own element for each square, here 26 weeks of commits that scroll on a phone">
            <Chart label="Commits by day" data={COMMITS} x="week" y="day" minStep={18} transition={ChartTransition.SPREAD} className="h-44">
              <ChartAxis ticks={["Mon", "Wed", "Fri"]} />{BOTTOM}
              <ChartCells value="commits" cell={({ heat, active }) => <div className={`absolute inset-px rounded-full bg-emerald-600 ${active ? "ring-2 ring-zinc-900" : ""}`} style={{ opacity: 0.08 + heat * 0.92 }} />} />
              <ChartTooltip>{({ marks: [mark] }) => <p><b>{mark.label} commits</b> on {mark.row.day}, {mark.row.week}</p>}</ChartTooltip>
            </Chart>
          </Variant>
        </Board>
      </Demo>

      <Demo name="ChartDots">
        <Board>
          <Variant caption="Scatter plot: the SCATTER transition pops the points in at random, and CROSS reads both axes">
            <Chart label="Training and pace" data={RUNNERS} x="training" y="pace" palette={HUES} transition={ChartTransition.SCATTER} cursor={ChartCursor.CROSS}>
              <ChartAxis title="Minutes per kilometre" /><ChartAxis side={ChartSide.BOTTOM} title="Hours of training a week" />
              <ChartLegend toggle /><ChartDots colorBy="club" /><ChartTooltip />
            </Chart>
          </Variant>
          <Variant caption="Bubble chart: value sets the size · SPRING">
            <Chart label="Income and life expectancy" data={COUNTRIES} x="income" y="years" palette={HUES} transition={ChartTransition.SPRING}>
              <ChartAxis title="Life expectancy" /><ChartAxis side={ChartSide.BOTTOM} title="Income per person" format={money} />
              <ChartDots value="people" />
              <ChartTooltip>{({ marks: [{ row }] }) => <><b>{row.country}</b><span>{row.people} million people</span><span>{row.years} years, ${row.income}k</span></>}</ChartTooltip>
            </Chart>
          </Variant>
          <Variant className="col-span-full" caption="Timeline chart: milestones on a date axis, each one your own markup · minStep lets it scroll on a phone">
            <Chart label="This year's milestones" data={EVENTS} x="when" y={() => 0} xDomain={["2025-12-01", "2026-12-01"]} yDomain={[-1, 1]} tracking="item" minStep={140} transition={ChartTransition.FROM_LEFT} className="h-60">
              <ChartAxis side={ChartSide.BOTTOM} grid={false} />
              <ChartRule y={0} className="border-solid!" />
              <ChartDots dot={({ row, index, active }) => (
                <div className={`relative size-3.5 rounded-full border-2 border-indigo-600 ring-4 ring-white ${active ? "bg-indigo-600" : "bg-white"}`}>
                  <div className={`absolute left-1/2 flex w-32 -translate-x-1/2 flex-col items-center gap-0.5 text-center text-xs ${index % 2 ? "top-6" : "bottom-6"}`}>
                    <b>{row.what}</b><span className="text-zinc-500">{row.note}</span>
                  </div>
                </div>
              )} />
            </Chart>
          </Variant>
          <Variant caption="Lollipop chart: thin bars under dots"><Chart label="Returns by reason" data={REASONS} y="reason" x="count" palette={HUES}>{LEFT}<ChartBars size={0.08} quiet /><ChartDots color="var(--chart-1)" className="[--chart-dot:0.875rem]" /><ChartTooltip /></Chart></Variant>
          <Variant caption="dot: your own element at each point"><Chart label="Design and code scores" data={SCORES} x="design" y="code" xDomain={[50, 100]} yDomain={[50, 100]} tracking="item"><ChartAxis title="Code" /><ChartAxis side={ChartSide.BOTTOM} title="Design" /><ChartDots dot={({ row, active }) => <span className={`grid size-9 place-items-center rounded-full text-xs font-semibold text-white ring-2 ring-white ${active ? "bg-indigo-700" : "bg-indigo-500"}`}>{row.initials}</span>} /><ChartTooltip>{({ marks: [{ row }] }) => <><b>{row.name}</b><span>Design {row.design}, code {row.code}</span></>}</ChartTooltip></Chart></Variant>
        </Board>
      </Demo>

      <Demo name="ChartLine">
        <Board>
          <Variant caption="Line chart: TRACE draws it from left to right · ChartRule adds a goal and a period">
            <Chart label="Visits by day" data={DAYS} x="day" y="visits" transition={ChartTransition.TRACE}>{LEFT}{BOTTOM}<ChartRule x={["2026-02-10", "2026-02-24"]} label="Sale" /><ChartLine /><ChartRule y={600} label="Goal" /><ChartTooltip /></Chart>
          </Variant>
          <Variant caption="Area chart: area={ChartArea.FADE} and a smooth curve"><Chart label="Sales and costs" data={MONTHS} x="month" yFormat={money} palette={HUES}>{LEFT}{BOTTOM}<ChartLegend toggle /><ChartLine y="sales" name="Sales" area={ChartArea.FADE} curve="smooth" /><ChartLine y="costs" name="Costs" area={ChartArea.FADE} curve="smooth" /><ChartTooltip /></Chart></Variant>
          <Variant caption="Stacked areas: stack with ChartArea.SOLID"><Chart label="Listening by genre" data={LISTENING} x="month" palette={HUES}>{LEFT}{BOTTOM}<ChartLegend toggle />{GENRES.map(([field, name]) => <ChartLine key={field} y={field} name={name} stack area={ChartArea.SOLID} curve="smooth" />)}<ChartTooltip /></Chart></Variant>
          <Variant caption={'Stream chart: the same layers with stacking="center"'}><Chart label="Listening by genre" data={LISTENING} x="month" stacking="center" palette={HUES} transition={ChartTransition.SPREAD}>{BOTTOM}<ChartLegend toggle />{GENRES.map(([field, name]) => <ChartLine key={field} y={field} name={name} stack area={ChartArea.SOLID} curve="smooth" />)}<ChartTooltip /></Chart></Variant>
          <Variant caption="Radar chart: polar bends the same line around a circle"><Chart label="Plans compared" data={PLANS} x="quality" polar yDomain={[0, 100]} palette={HUES}><ChartAxis ticks={[25, 50, 75, 100]} />{BOTTOM}<ChartLegend toggle /><ChartLine y="basic" name="Basic" area={ChartArea.TINT} /><ChartLine y="team" name="Team" area={ChartArea.TINT} /><ChartTooltip /></Chart></Variant>
          <Variant caption="Gaps: a missing reading breaks the line · the second one sets connectNulls">
            <Chart label="Temperature" data={SENSOR} x="hour" y="degrees" yDomain={[10, 26]} yFormat={(value) => `${value}°`} palette={HUES} className="h-32">{LEFT}{BOTTOM}<ChartLine curve="step" /><ChartTooltip /></Chart>
            <Chart label="Temperature, gaps joined" data={SENSOR} x="hour" y="degrees" yDomain={[10, 26]} yFormat={(value) => `${value}°`} palette={HUES} className="h-32">{LEFT}{BOTTOM}<ChartLine connectNulls /><ChartTooltip /></Chart>
          </Variant>
          <Variant caption="Forecast: a solid line for what happened, a dashed one for what comes next, and quiet bars for the likely range">
            <Chart label="Sales forecast" data={FORECAST} x="month" yFormat={money} palette={HUES}>
              {LEFT}{BOTTOM}
              <ChartBars y={["low", "high"]} name="Range" overlay quiet size={0.5} preset={ChartBarPreset.PILL} color="var(--color-sky-100)" />
              <ChartLine y="sold" name="Sold" color="var(--chart-1)" />
              <ChartLine y="expected" name="Expected" color="var(--chart-1)" lineClass="[stroke-dasharray:5_5]" />
              <ChartTooltip />
            </Chart>
          </Variant>
          <Variant caption="line and dot: your own SVG for the path, your own element for the points">
            <Chart label="Sales by month" data={MONTHS} x="month" y="sales" yFormat={money} transition={ChartTransition.TRACE_BACK}>
              {LEFT}{BOTTOM}
              <ChartLine curve="smooth" dots="always"
                line={({ path }) => (
                  <>
                    <defs><linearGradient id="demo-chart-warmth"><stop stopColor="#6366f1" /><stop offset="1" stopColor="#f43f5e" /></linearGradient></defs>
                    <path d={path} fill="none" stroke="url(#demo-chart-warmth)" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                  </>
                )}
                dot={({ row, active }) => <span className={`block rounded-full border-2 border-white shadow ${active ? "size-5" : "size-3"} ${row.sales > 70 ? "bg-rose-500" : "bg-indigo-500"}`} />} />
              <ChartTooltip />
            </Chart>
          </Variant>
          <Variant caption="inside: the values sit on the plot, so the chart fills its card from edge to edge">
            <div className="overflow-hidden rounded-2xl border border-zinc-200">
              <p className="px-4 pt-4 text-sm font-medium">Visits by day</p>
              <Chart label="Visits by day" data={DAYS} x="day" y="visits" palette={HUES} className="h-60 [--chart-inset:1.5rem_0_0.5rem]">
                <ChartAxis side={ChartSide.RIGHT} inside />{BOTTOM}<ChartLine area={ChartArea.FADE} curve="smooth" /><ChartTooltip />
              </Chart>
            </div>
          </Variant>
        </Board>
      </Demo>

      <Demo name="ChartNetwork">
        <Board>
          <Variant caption="Network chart: links join rows, colorBy groups them, value sets the size and weight the width of a link · drag a node"><Chart label="Who works together" data={STAFF} x="person" palette={HUES} className="h-96"><ChartLegend toggle /><ChartNetwork links={PAIRS} colorBy="group" value="projects" weight="hours" label /><ChartTooltip /></Chart></Variant>
          <Variant caption="flow makes the links run from source to target · node takes your own element"><Chart label="How a request travels" data={SERVICES} x="service" className="h-96"><ChartNetwork links={CALLS} flow sizes={[72, 72]} node={({ row, active }) => <span className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap ${active ? "border-zinc-900 bg-zinc-900 text-white" : "border-zinc-300 bg-white"}`}><span aria-hidden="true">{row.icon}</span>{row.service}</span>} /><ChartTooltip>{({ marks: [{ row }] }) => `${row.service} answers in ${row.ms} ms`}</ChartTooltip></Chart></Variant>
        </Board>
      </Demo>

      <Demo name="ChartPie">
        <Board>
          <Variant caption="Pie chart: press a name in the legend to leave it out"><Chart label="Devices" data={DEVICES} x="device" y="share" yFormat={(value) => `${value}%`} palette={HUES}><ChartLegend preset={ChartLegendPreset.RIGHT} toggle /><ChartPie label={(slice) => (slice.share! > 0.08 ? percent(slice.share) : null)} /><ChartTooltip /></Chart></Variant>
          <Variant caption="Donut chart: inner makes the hole, center fills it and follows the pointer"><Chart label="Devices" data={DEVICES} x="device" y="share" yFormat={(value) => `${value}%`} palette={HUES} hover={ChartHover.LIFT}><ChartPie inner={0.68} corner={0.03} label={(slice) => slice.name} labelAt="outside" center={(slice) => <><b className="text-2xl">{slice?.label ?? "8,214"}</b><span className="text-xs text-zinc-500">{slice?.name ?? "visits today"}</span></>} /></Chart></Variant>
          <Variant caption="Gauge: start, end, total and track"><Chart label="Disk used" data={[{ name: "Used", used: 68 }]} x="name" y="used" palette={HUES} className="h-44"><ChartPie inner={0.76} start={-110} end={110} total={100} track corner={0.12} center={<><b className="text-3xl">68%</b><span className="text-xs text-zinc-500">of 512 GB used</span></>} /></Chart></Variant>
          <Variant caption="Two rings: two ChartPie layers of different inner and outer">
            <Chart label="Devices and systems" palette={HUES} transition={ChartTransition.TRACE}>
              <ChartPie data={DEVICES} x="device" y="share" inner={0.35} outer={0.68} label={(slice) => (slice.share! > 0.08 ? slice.name : null)} />
              <ChartPie data={PHONES} x="system" y="share" inner={0.72} color={(row) => `color-mix(in oklab, ${DEVICE_TONES[row.device]} 55%, white)`} />
              <ChartTooltip />
            </Chart>
          </Variant>
        </Board>
      </Demo>

      <Demo name="ChartTreemap">
        <Board>
          <Variant caption="Treemap: y sets the area and colorBy groups the tiles"><Chart label="Storage" data={FILES} x="name" y="size" yFormat={(value) => `${value} GB`} palette={HUES}><ChartLegend toggle /><ChartTreemap colorBy="kind" label /><ChartTooltip /></Chart></Variant>
          <Variant caption="tile: your own markup in each area"><Chart label="Storage" data={FILES} x="name" y="size" yFormat={(value) => `${value} GB`} transition={ChartTransition.SPRING}><ChartTreemap tile={(tile) => <div className={`absolute inset-0.5 flex flex-col justify-between overflow-hidden rounded-xl p-2 text-xs ${tile.active ? "bg-indigo-600 text-white" : "bg-indigo-100 text-indigo-950"}`}><b className="truncate">{tile.heading}</b>{tile.share! > 0.07 ? <span className="tabular-nums">{tile.label}</span> : null}</div>} /></Chart></Variant>
        </Board>
      </Demo>
    </>
  );
});

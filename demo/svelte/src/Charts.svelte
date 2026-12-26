<script lang="ts">
  import { onDestroy } from "svelte";
  import Chart, { type ChartActive, type ChartMark, type ChartValue } from "@marthvon/gibbing-headless-ui-svelte/Chart";
  import ChartAxis from "@marthvon/gibbing-headless-ui-svelte/extensions/ChartAxis";
  import ChartBars from "@marthvon/gibbing-headless-ui-svelte/extensions/ChartBars";
  import ChartCells from "@marthvon/gibbing-headless-ui-svelte/extensions/ChartCells";
  import ChartDots from "@marthvon/gibbing-headless-ui-svelte/extensions/ChartDots";
  import ChartLayer from "@marthvon/gibbing-headless-ui-svelte/extensions/ChartLayer";
  import ChartLegend from "@marthvon/gibbing-headless-ui-svelte/extensions/ChartLegend";
  import ChartLine from "@marthvon/gibbing-headless-ui-svelte/extensions/ChartLine";
  import ChartNetwork from "@marthvon/gibbing-headless-ui-svelte/extensions/ChartNetwork";
  import ChartPie from "@marthvon/gibbing-headless-ui-svelte/extensions/ChartPie";
  import ChartRule from "@marthvon/gibbing-headless-ui-svelte/extensions/ChartRule";
  import ChartTooltip from "@marthvon/gibbing-headless-ui-svelte/extensions/ChartTooltip";
  import ChartTreemap from "@marthvon/gibbing-headless-ui-svelte/extensions/ChartTreemap";
  import DualSlider from "@marthvon/gibbing-headless-ui-svelte/DualSlider";
  import {
    ChartArea, ChartBarPreset, ChartCursor, ChartHover, ChartLegendPreset, ChartPalette, ChartSide, ChartTooltipPreset, ChartTransition
  } from "@marthvon/gibbing-headless-ui-svelte/presets.client";
  import {
    AGES, CALLS, CHANGES, COMMITS, COUNTRIES, DAYS, DEVICES, EVENTS, FILES, FORECAST, GENRES, GOALS, HALF, HOURS, LISTENING, MONTHS, PAIRS, PHONES, PLANS, PRICES, REASONS, RINGS, RUNNERS, SCORES, SENSOR, SERVICES, SPENDING, STAFF,
    STAGES, TASKS, WEATHER, money, percent, readings
  } from "../../charts";

  const HUES = ChartPalette.HUES;
  const TRANSITIONS: [ChartTransition, string][] = [
    [ChartTransition.RISE, "RISE"], [ChartTransition.DROP, "DROP"], [ChartTransition.FROM_LEFT, "FROM_LEFT"], [ChartTransition.FROM_RIGHT, "FROM_RIGHT"], [ChartTransition.TRACE, "TRACE"], [ChartTransition.TRACE_BACK, "TRACE_BACK"],
    [ChartTransition.SPREAD, "SPREAD"], [ChartTransition.SCATTER, "SCATTER"], [ChartTransition.SPRING, "SPRING"], [ChartTransition.FADE, "FADE"], [ChartTransition.NONE, "NONE"]
  ];
  const HOVERS: [ChartHover, string][] = [[ChartHover.DIM, "DIM"], [ChartHover.LIFT, "LIFT"], [ChartHover.SPOTLIGHT, "SPOTLIGHT"], [ChartHover.NONE, "NONE"]];
  const CURSORS: [ChartCursor, string][] = [[ChartCursor.BAND, "BAND"], [ChartCursor.LINE, "LINE"], [ChartCursor.CROSS, "CROSS"], [ChartCursor.NONE, "NONE"]];
  const TOOLTIPS: [ChartTooltipPreset, string][] = [[ChartTooltipPreset.TOP, "TOP"], [ChartTooltipPreset.SIDE, "SIDE"], [ChartTooltipPreset.FOLLOW, "FOLLOW"]];
  const TILES: [string, "sales" | "visits" | "fees", string][] = [["Sales", "sales", "text-emerald-700"], ["Visits", "visits", "text-indigo-700"], ["Fees", "fees", "text-rose-700"]];
  const DEVICE_TONES: Record<string, string> = { Phone: "var(--chart-1)", Laptop: "var(--chart-2)", Tablet: "var(--chart-3)", TV: "var(--chart-4)", Watch: "var(--chart-5)" };

  let transition = ChartTransition.TRACE as ChartTransition;
  let run = 0;
  let hover = ChartHover.DIM as ChartHover;
  let cursor = ChartCursor.BAND as ChartCursor;
  let place = ChartTooltipPreset.TOP as ChartTooltipPreset;
  let month: ChartValue | null = null;
  let shown = [0, DAYS.length - 1];
  let step = 0;
  let running = false;
  let timer: ReturnType<typeof setInterval> | undefined;

  const follow = (active: ChartActive | null) => (month = active?.value ?? null);
  const replay = (next: ChartTransition) => {
    transition = next;
    run += 1;
  };

  function toggleLive() {
    running = !running;
    clearInterval(timer);
    if (running) timer = setInterval(() => (step += 1), 1400);
  }

  onDestroy(() => clearInterval(timer));
</script>

{#snippet picks(label: string, options: readonly (readonly [string, string])[], value: string, onpick: (value: any) => void)}
  <div class="flex flex-wrap gap-1.5" role="group" aria-label={label}>
    {#each options as [option, name] (name)}
      <button type="button" aria-pressed={option === value} onclick={() => onpick(option)}
        class="rounded-md border border-zinc-300 px-2.5 py-1 text-xs aria-pressed:border-zinc-900 aria-pressed:bg-zinc-900 aria-pressed:text-white">{name}</button>
    {/each}
  </div>
{/snippet}
{#snippet shareLabel(mark: ChartMark)}{percent(mark.share)}{/snippet}

<section id="Chart" data-component="Chart" class="demo">
  <h2 class="demo-title">Chart</h2>
  <div class="grid grid-cols-[repeat(auto-fill,minmax(min(100%,22rem),1fr))] gap-x-8 gap-y-10 [--chart-surface:white]">
    <figure class="variant"><figcaption>Overlaid: bars, a line, an area, a goal and a period are layers in one Chart, painted in the order you write them · press a name in the legend to hide it</figcaption>
      <Chart label="Sales, costs and profit" data={MONTHS} x="month" yFormat={money} palette={HUES}>
        <ChartAxis /><ChartAxis side={ChartSide.BOTTOM} />
        <ChartLegend toggle />
        <ChartRule x={["Jun", "Aug"]} label="Summer" />
        <ChartBars y="sales" name="Sales" />
        <ChartLine y="profit" name="Profit" area={ChartArea.TINT} curve="smooth" />
        <ChartLine y="costs" name="Costs" dots="always" />
        <ChartRule y={90} label="Goal" labelAt="start" />
        <ChartTooltip />
      </Chart>
    </figure>
    <figure class="variant"><figcaption>Two charts, one pointer: pass onhover's value to the other chart's active · for two units, this reads better than two scales on one chart</figcaption>
      <Chart label="Sales by month" data={MONTHS} x="month" y="sales" yFormat={money} palette={HUES} active={month} onhover={follow} padding={0.5} className="h-36"><ChartAxis className="w-12" /><ChartLine area={ChartArea.TINT} /><ChartTooltip /></Chart>
      <Chart label="Visits by month" data={MONTHS} x="month" y="visits" palette={HUES} active={month} onhover={follow} className="h-36"><ChartAxis className="w-12" /><ChartAxis side={ChartSide.BOTTOM} /><ChartBars color="var(--chart-3)" /><ChartTooltip /></Chart>
    </figure>
    <figure class="variant col-span-full"><figcaption>Eleven entrances, on the whole chart or on one layer · press one to play it again · charts wait until they scroll into view, and stand still when the reader asks for less motion</figcaption>
      {@render picks("Transition", TRANSITIONS, transition, replay)}
      {#key run}
        <div class="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
          <Chart {transition} palette={HUES} className="h-36" label="Sales by month" data={MONTHS} x="month" y="sales"><ChartLine dots="always" /></Chart>
          <Chart {transition} palette={HUES} className="h-36" label="Sales and costs by month" data={MONTHS} x="month"><ChartLine y="sales" area={ChartArea.TINT} curve="smooth" /><ChartLine y="costs" area={ChartArea.TINT} curve="smooth" /></Chart>
          <Chart {transition} palette={HUES} className="h-36" label="Profit by month" data={MONTHS} x="month" y="profit"><ChartBars /><ChartRule y={0} /></Chart>
          <Chart {transition} palette={HUES} className="h-36" label="Returns by reason" data={REASONS} y="reason" x="count"><ChartBars /></Chart>
          <Chart {transition} palette={HUES} className="h-36" label="Training and pace" data={RUNNERS} x="training" y="pace"><ChartDots /></Chart>
          <Chart {transition} palette={HUES} className="h-36" label="Orders by hour" data={HOURS} x="hour" y="day"><ChartCells value="orders" /></Chart>
          <Chart {transition} palette={HUES} className="h-36" label="Devices" data={DEVICES} x="device" y="share"><ChartPie inner={0.6} /></Chart>
          <Chart {transition} palette={HUES} className="h-36" label="Plans compared" data={PLANS} x="quality" polar yDomain={[0, 100]}><ChartAxis ticks={3}>{#snippet tick()}{/snippet}</ChartAxis><ChartLine y="team" area={ChartArea.TINT} dots="always" /></Chart>
        </div>
      {/key}
    </figure>
    <figure class="variant col-span-full"><figcaption>hover styles the marks, cursor draws the guide and the tooltip's preset places the card · works with a mouse, a finger or the arrow keys</figcaption>
      <div class="flex flex-wrap gap-x-6 gap-y-2">
        {@render picks("Hover", HOVERS, hover, (next) => (hover = next))}
        {@render picks("Cursor", CURSORS, cursor, (next) => (cursor = next))}
        {@render picks("Tooltip", TOOLTIPS, place, (next) => (place = next))}
      </div>
      <div class="grid grid-cols-[repeat(auto-fill,minmax(min(100%,14rem),1fr))] gap-6">
        <Chart {hover} {cursor} palette={HUES} className="h-48" label="Sales and costs" data={HALF} x="month"><ChartAxis side={ChartSide.BOTTOM} /><ChartBars y="sales" name="Sales" /><ChartBars y="costs" name="Costs" /><ChartTooltip preset={place} /></Chart>
        <Chart {hover} {cursor} palette={HUES} className="h-48" label="Sales and costs over the year" data={MONTHS} x="month"><ChartAxis side={ChartSide.BOTTOM} /><ChartLine y="sales" name="Sales" /><ChartLine y="costs" name="Costs" /><ChartTooltip preset={place} /></Chart>
        <Chart {hover} {cursor} palette={HUES} className="h-48" label="Training and pace" data={RUNNERS} x="training" y="pace"><ChartAxis side={ChartSide.BOTTOM} /><ChartDots colorBy="club" /><ChartTooltip preset={place} /></Chart>
      </div>
    </figure>
    <figure class="variant"><figcaption>Anything on hover: the tooltip takes your own markup, here a card that holds another chart</figcaption>
      <Chart label="Devices" data={DEVICES} x="device" y="share" yFormat={(value) => `${value}%`} palette={HUES}>
        <ChartAxis /><ChartAxis side={ChartSide.BOTTOM} />
        <ChartBars colorBy="device" />
        <ChartTooltip>
          {#snippet children({ heading, marks: [mark] })}
            <div class="flex w-52 flex-col gap-2">
              <p class="flex items-baseline justify-between"><b class="text-lg">{mark.label}</b><span class="text-zinc-500">{heading}</span></p>
              <Chart label="{heading} by system" data={PHONES.filter((row) => row.device === heading)} y="system" x="share" xDomain={[0, 54]} palette={HUES} tracking="none" minStep={24} className="[--chart-height:0] [--chart-inset:0]">
                <ChartAxis /><ChartBars color={mark.color} label />
              </Chart>
            </div>
          {/snippet}
        </ChartTooltip>
      </Chart>
    </figure>
    <figure class="variant"><figcaption>Your own layer: ChartLayer hands you the scales, so any markup can sit on a data point</figcaption>
      <Chart label="Sales by month" data={MONTHS} x="month" y="sales" yFormat={money} yDomain={[0, 140]} palette={HUES} transition={ChartTransition.TRACE}>
        <ChartAxis /><ChartAxis side={ChartSide.BOTTOM} />
        <ChartLine curve="smooth" />
        <ChartLayer>
          {#snippet children({ x, y })}
            <div class="absolute flex -translate-x-1/2 -translate-y-full flex-col items-center" style="left:{x('Jul') * 100}%;top:{y(72) * 100}%">
              <span class="rounded-lg bg-zinc-900 px-2.5 py-1.5 text-xs whitespace-nowrap text-white">New shop opens</span>
              <span class="h-8 w-px bg-zinc-900"></span>
              <span class="-mb-1 size-2 rounded-full bg-zinc-900"></span>
            </div>
          {/snippet}
        </ChartLayer>
        <ChartTooltip />
      </Chart>
    </figure>
    <figure class="variant"><figcaption>Zoom: a DualSlider drives xDomain, and the marks glide to their new places</figcaption>
      <Chart label="Visits by day" data={DAYS} x="day" y="visits" xDomain={[DAYS[shown[0]].day, DAYS[shown[1]].day]} palette={HUES} transition={ChartTransition.TRACE} className="h-52"><ChartAxis /><ChartAxis side={ChartSide.BOTTOM} /><ChartLine area={ChartArea.FADE} /><ChartTooltip /></Chart>
      <div>
        <Chart label="All 120 days" data={DAYS} x="day" y="visits" tracking="none" className="h-8 text-zinc-400 [--chart-inset:0]"><ChartLine /></Chart>
        <DualSlider label="Days shown" formId="demo-chart-zoom" max={DAYS.length - 1} on:change={({ detail }) => (shown = String(detail).split(",").map(Number))} />
      </div>
    </figure>
    <figure class="variant"><figcaption>Live data: pass new rows and every mark moves to its new place · rows keep their identity through x, or through itemKey</figcaption>
      <button type="button" aria-pressed={running} onclick={toggleLive} class="w-fit rounded-md border border-zinc-300 px-2.5 py-1 text-xs aria-pressed:border-zinc-900 aria-pressed:bg-zinc-900 aria-pressed:text-white">{running ? "Pause" : "Start"}</button>
      <Chart label="Load and memory" data={readings(step)} x="second" yDomain={[0, 100]} yFormat={(value) => `${value}%`} palette={HUES} className="h-52"><ChartAxis /><ChartAxis side={ChartSide.BOTTOM} /><ChartLegend /><ChartBars y="load" name="Load" /><ChartLine y="memory" name="Memory" /><ChartTooltip /></Chart>
    </figure>
    <figure class="variant"><figcaption>{"minStep={30}: 60 days keep a finger's width each, the chart scrolls sideways and the axis stays in view · shown at phone width"}</figcaption>
      <div class="w-80 max-w-full rounded-3xl border border-zinc-300 p-3">
        <Chart label="Visits by day" data={DAYS.slice(0, 60)} x="day" y="visits" minStep={30} palette={HUES}><ChartAxis /><ChartAxis side={ChartSide.BOTTOM} /><ChartBars /><ChartTooltip /></Chart>
      </div>
    </figure>
    <figure class="variant"><figcaption>The default palette is shades of the text colour, so a sparkline takes its tone from a text class</figcaption>
      <div class="grid grid-cols-3 gap-3">
        {#each TILES as [name, field, tone] (name)}
          <div class="min-w-0 rounded-xl border border-zinc-200 p-3">
            <p class="text-xs text-zinc-500">{name}</p>
            <p class="text-lg font-semibold">{MONTHS[11][field].toLocaleString("en")}</p>
            <Chart label="{name} by month" data={MONTHS} x="month" y={field} className="h-12 [--chart-inset:0.25rem_0] {tone}"><ChartLine area={ChartArea.FADE} /></Chart>
          </div>
        {/each}
      </div>
      <Chart label="Returns" data={[]} x="month" y="sales" empty="No returns this month" className="h-32"><ChartAxis /><ChartAxis side={ChartSide.BOTTOM} /><ChartBars /></Chart>
    </figure>
  </div>
</section>

<section id="ChartBars" data-component="ChartBars" class="demo">
  <h2 class="demo-title">ChartBars</h2>
  <div class="grid grid-cols-[repeat(auto-fill,minmax(min(100%,22rem),1fr))] gap-x-8 gap-y-10 [--chart-surface:white]">
    <figure class="variant"><figcaption>Bar chart: label writes each value at the end of its bar</figcaption>
      <Chart label="Sales by month" data={MONTHS} x="month" y="sales"><ChartAxis /><ChartAxis side={ChartSide.BOTTOM} /><ChartBars label /><ChartTooltip /></Chart>
    </figure>
    <figure class="variant"><figcaption>Grouped bars: one ChartBars for each series</figcaption>
      <Chart label="Sales and costs" data={HALF} x="month" yFormat={money} palette={HUES}><ChartAxis /><ChartAxis side={ChartSide.BOTTOM} /><ChartLegend toggle /><ChartBars y="sales" name="Sales" /><ChartBars y="costs" name="Costs" /><ChartTooltip /></Chart>
    </figure>
    <figure class="variant"><figcaption>Stacked bars: stack</figcaption>
      <Chart label="Where the money goes" data={MONTHS} x="month" yFormat={money} palette={HUES}><ChartAxis /><ChartAxis side={ChartSide.BOTTOM} /><ChartLegend toggle />{#each SPENDING as [field, name] (field)}<ChartBars y={field} {name} stack />{/each}<ChartTooltip /></Chart>
    </figure>
    <figure class="variant"><figcaption>Shares of a whole: stacking="share", with the months on y so the bars lie down</figcaption>
      <Chart label="Shares by month" data={HALF} y="month" stacking="share" palette={HUES}><ChartAxis /><ChartAxis side={ChartSide.BOTTOM} /><ChartLegend toggle />{#each SPENDING as [field, name] (field)}<ChartBars x={field} {name} stack label={shareLabel} />{/each}<ChartTooltip /></Chart>
    </figure>
    <figure class="variant"><figcaption>Negative bars hang from zero · color can depend on the row</figcaption>
      <Chart label="Profit by month" data={MONTHS} x="month" y="profit" palette={HUES}><ChartAxis /><ChartAxis side={ChartSide.BOTTOM} /><ChartBars color={(row) => (row.profit < 0 ? "var(--chart-8)" : "var(--chart-1)")} label /><ChartTooltip /></Chart>
    </figure>
    <figure class="variant"><figcaption>Discrete bars: colorBy gives each value its own colour, legend entry and toggle</figcaption>
      <Chart label="Devices" data={DEVICES} x="device" y="share" yFormat={(value) => `${value}%`} palette={HUES}><ChartAxis /><ChartAxis side={ChartSide.BOTTOM} /><ChartBars colorBy="device" label /><ChartTooltip /></Chart>
    </figure>
    <figure class="variant"><figcaption>Horizontal bars: put the categories on y · long names wrap</figcaption>
      <Chart label="Returns by reason" data={REASONS} y="reason" x="count"><ChartAxis /><ChartBars label /><ChartTooltip /></Chart>
    </figure>
    <figure class="variant"><figcaption>barClass and bar: your own classes on the default bar, or your own element in its place</figcaption>
      <Chart label="Sales by month" data={MONTHS} x="month" y="sales" className="h-32"><ChartAxis side={ChartSide.BOTTOM} />
        <ChartBars barClass={(bar) => (bar.row.month === "Dec" ? "bg-emerald-600" : "bg-zinc-300")}>{#snippet label(bar)}{bar.row.month === "Dec" ? "Best" : ""}{/snippet}</ChartBars>
      </Chart>
      <Chart label="Sales by month" data={MONTHS} x="month" y="sales" className="h-32"><ChartAxis side={ChartSide.BOTTOM} />
        <ChartBars>{#snippet bar()}<div class="size-full rounded-t-lg bg-linear-to-t from-indigo-600 to-fuchsia-400"></div>{/snippet}</ChartBars><ChartTooltip />
      </Chart>
    </figure>
    <figure class="variant"><figcaption>{'Gantt chart: x={["start", "end"]} gives each bar two ends'}</figcaption>
      <Chart label="Release plan" data={TASKS} y="task" x={["start", "end"]} palette={HUES}><ChartAxis /><ChartAxis side={ChartSide.BOTTOM} /><ChartLegend toggle /><ChartBars colorBy="who" labelAt="middle">{#snippet label(bar)}{bar.row.who}{/snippet}</ChartBars><ChartRule x="2026-04-17" label="Today" /><ChartTooltip /></Chart>
    </figure>
    <figure class="variant"><figcaption>Funnel chart: stacking="center" and the TAPER preset</figcaption>
      <Chart label="From visit to purchase" data={STAGES} y="stage" x="people" stacking="center" padding={0.04}><ChartAxis /><ChartBars stack preset={ChartBarPreset.TAPER} label /><ChartTooltip /></Chart>
    </figure>
    <figure class="variant"><figcaption>Bullet chart: five overlaid layers of different size, with a TICK for the target</figcaption>
      <Chart label="Goals" data={GOALS} y="goal" className="h-44">
        <ChartAxis /><ChartAxis side={ChartSide.BOTTOM} />
        <ChartBars x="good" overlay quiet preset={ChartBarPreset.SQUARE} color="var(--color-zinc-100)" />
        <ChartBars x="fair" overlay quiet preset={ChartBarPreset.SQUARE} color="var(--color-zinc-200)" />
        <ChartBars x="poor" overlay quiet preset={ChartBarPreset.SQUARE} color="var(--color-zinc-300)" />
        <ChartBars x="actual" overlay size={0.35} />
        <ChartBars x="target" overlay size={0.7} preset={ChartBarPreset.TICK} color="var(--color-red-600)" />
        <ChartTooltip />
      </Chart>
    </figure>
    <figure class="variant"><figcaption>{'Histogram: x={["from", "to"]} makes each bar as wide as its range'}</figcaption>
      <Chart label="Visitors by age" data={AGES} x={["from", "to"]} y="people"><ChartAxis /><ChartAxis side={ChartSide.BOTTOM} /><ChartBars label /><ChartTooltip /></Chart>
    </figure>
    <figure class="variant"><figcaption>Range bars: y takes a low and a high, with the PILL preset</figcaption>
      <Chart label="This week's weather" data={WEATHER} x="day" y={["low", "high"]} yFormat={(value) => `${value}°`} palette={HUES}><ChartAxis /><ChartAxis side={ChartSide.BOTTOM} /><ChartBars preset={ChartBarPreset.PILL} size={0.5} color="var(--chart-2)" /><ChartTooltip /></Chart>
    </figure>
    <figure class="variant"><figcaption>Price chart: thin low-to-high bars behind open-to-close ones</figcaption>
      <Chart label="Share price" data={PRICES} x="day" yFormat={(value) => `$${value}`} palette={HUES}>
        <ChartAxis /><ChartAxis side={ChartSide.BOTTOM} />
        <ChartBars y={["low", "high"]} overlay quiet size={0.1} preset={ChartBarPreset.SQUARE} color="var(--color-zinc-400)" />
        <ChartBars y={["open", "close"]} overlay size={0.7} preset={ChartBarPreset.SQUARE} color={(row) => (row.close < row.open ? "var(--chart-8)" : "var(--chart-6)")} />
        <ChartTooltip />
      </Chart>
    </figure>
    <figure class="variant"><figcaption>Rose chart: the same bars with polar</figcaption>
      <Chart label="Sales by month" data={MONTHS} x="month" y="sales" polar={{ inner: 0.2 }} palette={HUES}><ChartAxis side={ChartSide.BOTTOM} /><ChartBars /><ChartTooltip /></Chart>
    </figure>
    <figure class="variant"><figcaption>Activity rings: polar, the categories on y, track and the PILL preset</figcaption>
      <Chart label="Activity" data={RINGS} y="ring" x="done" xDomain={[0, 1]} xFormat={(value) => percent(Number(value))} polar={{ inner: 0.4 }} palette={HUES}><ChartBars colorBy="ring" track preset={ChartBarPreset.PILL} /><ChartLegend preset={ChartLegendPreset.RIGHT} /><ChartTooltip /></Chart>
    </figure>
  </div>
</section>

<section id="ChartCells" data-component="ChartCells" class="demo">
  <h2 class="demo-title">ChartCells</h2>
  <div class="grid grid-cols-[repeat(auto-fill,minmax(min(100%,22rem),1fr))] gap-x-8 gap-y-10 [--chart-surface:white]">
    <figure class="variant"><figcaption>Heat map: value sets the heat, and the cells warm up from the neutral tone</figcaption>
      <Chart label="Orders by hour" data={HOURS} x="hour" y="day" palette={HUES}><ChartAxis /><ChartAxis side={ChartSide.BOTTOM} /><ChartLegend preset={ChartLegendPreset.BOTTOM} /><ChartCells value="orders" /><ChartTooltip /></Chart>
    </figure>
    <figure class="variant"><figcaption>{"middle={0}: two colours that part at zero"}</figcaption>
      <Chart label="Change by region" data={CHANGES} x="month" y="region" palette={HUES}><ChartAxis /><ChartAxis side={ChartSide.BOTTOM} /><ChartLegend preset={ChartLegendPreset.BOTTOM} /><ChartCells value="change" middle={0}>{#snippet label(cell)}{Number(cell.value) > 0 ? "+" : ""}{cell.value}%{/snippet}</ChartCells><ChartTooltip /></Chart>
    </figure>
    <figure class="variant col-span-full"><figcaption>cell: your own element for each square, here 26 weeks of commits that scroll on a phone</figcaption>
      <Chart label="Commits by day" data={COMMITS} x="week" y="day" minStep={18} transition={ChartTransition.SPREAD} className="h-44">
        <ChartAxis ticks={["Mon", "Wed", "Fri"]} /><ChartAxis side={ChartSide.BOTTOM} />
        <ChartCells value="commits">{#snippet cell({ heat, active })}<div class="absolute inset-px rounded-full bg-emerald-600 {active ? 'ring-2 ring-zinc-900' : ''}" style="opacity:{0.08 + heat * 0.92}"></div>{/snippet}</ChartCells>
        <ChartTooltip>{#snippet children({ marks: [mark] })}<p><b>{mark.label} commits</b> on {mark.row.day}, {mark.row.week}</p>{/snippet}</ChartTooltip>
      </Chart>
    </figure>
  </div>
</section>

<section id="ChartDots" data-component="ChartDots" class="demo">
  <h2 class="demo-title">ChartDots</h2>
  <div class="grid grid-cols-[repeat(auto-fill,minmax(min(100%,22rem),1fr))] gap-x-8 gap-y-10 [--chart-surface:white]">
    <figure class="variant"><figcaption>Scatter plot: the SCATTER transition pops the points in at random, and CROSS reads both axes</figcaption>
      <Chart label="Training and pace" data={RUNNERS} x="training" y="pace" palette={HUES} transition={ChartTransition.SCATTER} cursor={ChartCursor.CROSS}>
        <ChartAxis title="Minutes per kilometre" /><ChartAxis side={ChartSide.BOTTOM} title="Hours of training a week" />
        <ChartLegend toggle /><ChartDots colorBy="club" /><ChartTooltip />
      </Chart>
    </figure>
    <figure class="variant"><figcaption>Bubble chart: value sets the size · SPRING</figcaption>
      <Chart label="Income and life expectancy" data={COUNTRIES} x="income" y="years" palette={HUES} transition={ChartTransition.SPRING}>
        <ChartAxis title="Life expectancy" /><ChartAxis side={ChartSide.BOTTOM} title="Income per person" format={money} />
        <ChartDots value="people" />
        <ChartTooltip>{#snippet children({ marks: [{ row }] })}<b>{row.country}</b><span>{row.people} million people</span><span>{row.years} years, ${row.income}k</span>{/snippet}</ChartTooltip>
      </Chart>
    </figure>
    <figure class="variant col-span-full"><figcaption>Timeline chart: milestones on a date axis, each one your own markup · minStep lets it scroll on a phone</figcaption>
      <Chart label="This year's milestones" data={EVENTS} x="when" y={() => 0} xDomain={["2025-12-01", "2026-12-01"]} yDomain={[-1, 1]} tracking="item" minStep={140} transition={ChartTransition.FROM_LEFT} className="h-60">
        <ChartAxis side={ChartSide.BOTTOM} grid={false} />
        <ChartRule y={0} className="border-solid!" />
        <ChartDots>
          {#snippet dot({ row, index, active })}
            <div class="relative size-3.5 rounded-full border-2 border-indigo-600 ring-4 ring-white {active ? 'bg-indigo-600' : 'bg-white'}">
              <div class="absolute left-1/2 flex w-32 -translate-x-1/2 flex-col items-center gap-0.5 text-center text-xs {index % 2 ? 'top-6' : 'bottom-6'}">
                <b>{row.what}</b><span class="text-zinc-500">{row.note}</span>
              </div>
            </div>
          {/snippet}
        </ChartDots>
      </Chart>
    </figure>
    <figure class="variant"><figcaption>Lollipop chart: thin bars under dots</figcaption>
      <Chart label="Returns by reason" data={REASONS} y="reason" x="count" palette={HUES}><ChartAxis /><ChartBars size={0.08} quiet /><ChartDots color="var(--chart-1)" className="[--chart-dot:0.875rem]" /><ChartTooltip /></Chart>
    </figure>
    <figure class="variant"><figcaption>dot: your own element at each point</figcaption>
      <Chart label="Design and code scores" data={SCORES} x="design" y="code" xDomain={[50, 100]} yDomain={[50, 100]} tracking="item">
        <ChartAxis title="Code" /><ChartAxis side={ChartSide.BOTTOM} title="Design" />
        <ChartDots>{#snippet dot({ row, active })}<span class="grid size-9 place-items-center rounded-full text-xs font-semibold text-white ring-2 ring-white {active ? 'bg-indigo-700' : 'bg-indigo-500'}">{row.initials}</span>{/snippet}</ChartDots>
        <ChartTooltip>{#snippet children({ marks: [{ row }] })}<b>{row.name}</b><span>Design {row.design}, code {row.code}</span>{/snippet}</ChartTooltip>
      </Chart>
    </figure>
  </div>
</section>

<section id="ChartLine" data-component="ChartLine" class="demo">
  <h2 class="demo-title">ChartLine</h2>
  <div class="grid grid-cols-[repeat(auto-fill,minmax(min(100%,22rem),1fr))] gap-x-8 gap-y-10 [--chart-surface:white]">
    <figure class="variant"><figcaption>Line chart: TRACE draws it from left to right · ChartRule adds a goal and a period</figcaption>
      <Chart label="Visits by day" data={DAYS} x="day" y="visits" transition={ChartTransition.TRACE}><ChartAxis /><ChartAxis side={ChartSide.BOTTOM} /><ChartRule x={["2026-02-10", "2026-02-24"]} label="Sale" /><ChartLine /><ChartRule y={600} label="Goal" /><ChartTooltip /></Chart>
    </figure>
    <figure class="variant"><figcaption>{"Area chart: area={ChartArea.FADE} and a smooth curve"}</figcaption>
      <Chart label="Sales and costs" data={MONTHS} x="month" yFormat={money} palette={HUES}><ChartAxis /><ChartAxis side={ChartSide.BOTTOM} /><ChartLegend toggle /><ChartLine y="sales" name="Sales" area={ChartArea.FADE} curve="smooth" /><ChartLine y="costs" name="Costs" area={ChartArea.FADE} curve="smooth" /><ChartTooltip /></Chart>
    </figure>
    <figure class="variant"><figcaption>Stacked areas: stack with ChartArea.SOLID</figcaption>
      <Chart label="Listening by genre" data={LISTENING} x="month" palette={HUES}><ChartAxis /><ChartAxis side={ChartSide.BOTTOM} /><ChartLegend toggle />{#each GENRES as [field, name] (field)}<ChartLine y={field} {name} stack area={ChartArea.SOLID} curve="smooth" />{/each}<ChartTooltip /></Chart>
    </figure>
    <figure class="variant"><figcaption>Stream chart: the same layers with stacking="center"</figcaption>
      <Chart label="Listening by genre" data={LISTENING} x="month" stacking="center" palette={HUES} transition={ChartTransition.SPREAD}><ChartAxis side={ChartSide.BOTTOM} /><ChartLegend toggle />{#each GENRES as [field, name] (field)}<ChartLine y={field} {name} stack area={ChartArea.SOLID} curve="smooth" />{/each}<ChartTooltip /></Chart>
    </figure>
    <figure class="variant"><figcaption>Radar chart: polar bends the same line around a circle</figcaption>
      <Chart label="Plans compared" data={PLANS} x="quality" polar yDomain={[0, 100]} palette={HUES}><ChartAxis ticks={[25, 50, 75, 100]} /><ChartAxis side={ChartSide.BOTTOM} /><ChartLegend toggle /><ChartLine y="basic" name="Basic" area={ChartArea.TINT} /><ChartLine y="team" name="Team" area={ChartArea.TINT} /><ChartTooltip /></Chart>
    </figure>
    <figure class="variant"><figcaption>Gaps: a missing reading breaks the line · the second one sets connectNulls</figcaption>
      <Chart label="Temperature" data={SENSOR} x="hour" y="degrees" yDomain={[10, 26]} yFormat={(value) => `${value}°`} palette={HUES} className="h-32"><ChartAxis /><ChartAxis side={ChartSide.BOTTOM} /><ChartLine curve="step" /><ChartTooltip /></Chart>
      <Chart label="Temperature, gaps joined" data={SENSOR} x="hour" y="degrees" yDomain={[10, 26]} yFormat={(value) => `${value}°`} palette={HUES} className="h-32"><ChartAxis /><ChartAxis side={ChartSide.BOTTOM} /><ChartLine connectNulls /><ChartTooltip /></Chart>
    </figure>
    <figure class="variant"><figcaption>Forecast: a solid line for what happened, a dashed one for what comes next, and quiet bars for the likely range</figcaption>
      <Chart label="Sales forecast" data={FORECAST} x="month" yFormat={money} palette={HUES}>
        <ChartAxis /><ChartAxis side={ChartSide.BOTTOM} />
        <ChartBars y={["low", "high"]} name="Range" overlay quiet size={0.5} preset={ChartBarPreset.PILL} color="var(--color-sky-100)" />
        <ChartLine y="sold" name="Sold" color="var(--chart-1)" />
        <ChartLine y="expected" name="Expected" color="var(--chart-1)" lineClass="[stroke-dasharray:5_5]" />
        <ChartTooltip />
      </Chart>
    </figure>
    <figure class="variant"><figcaption>line and dot: your own SVG for the path, your own element for the points</figcaption>
      <Chart label="Sales by month" data={MONTHS} x="month" y="sales" yFormat={money} transition={ChartTransition.TRACE_BACK}>
        <ChartAxis /><ChartAxis side={ChartSide.BOTTOM} />
        <ChartLine curve="smooth" dots="always">
          {#snippet line({ path })}
            <defs><linearGradient id="demo-chart-warmth"><stop stop-color="#6366f1" /><stop offset="1" stop-color="#f43f5e" /></linearGradient></defs>
            <path d={path} fill="none" stroke="url(#demo-chart-warmth)" stroke-width="5" stroke-linecap="round" vector-effect="non-scaling-stroke" />
          {/snippet}
          {#snippet dot({ row, active })}<span class="block rounded-full border-2 border-white shadow {active ? 'size-5' : 'size-3'} {row.sales > 70 ? 'bg-rose-500' : 'bg-indigo-500'}"></span>{/snippet}
        </ChartLine>
        <ChartTooltip />
      </Chart>
    </figure>
    <figure class="variant"><figcaption>inside: the values sit on the plot, so the chart fills its card from edge to edge</figcaption>
      <div class="overflow-hidden rounded-2xl border border-zinc-200">
        <p class="px-4 pt-4 text-sm font-medium">Visits by day</p>
        <Chart label="Visits by day" data={DAYS} x="day" y="visits" palette={HUES} className="h-60 [--chart-inset:1.5rem_0_0.5rem]">
          <ChartAxis side={ChartSide.RIGHT} inside /><ChartAxis side={ChartSide.BOTTOM} /><ChartLine area={ChartArea.FADE} curve="smooth" /><ChartTooltip />
        </Chart>
      </div>
    </figure>
  </div>
</section>

<section id="ChartNetwork" data-component="ChartNetwork" class="demo">
  <h2 class="demo-title">ChartNetwork</h2>
  <div class="grid grid-cols-[repeat(auto-fill,minmax(min(100%,22rem),1fr))] gap-x-8 gap-y-10 [--chart-surface:white]">
    <figure class="variant"><figcaption>Network chart: links join rows, colorBy groups them, value sets the size and weight the width of a link · drag a node</figcaption>
      <Chart label="Who works together" data={STAFF} x="person" palette={HUES} className="h-96"><ChartLegend toggle /><ChartNetwork links={PAIRS} colorBy="group" value="projects" weight="hours" label /><ChartTooltip /></Chart>
    </figure>
    <figure class="variant"><figcaption>flow makes the links run from source to target · node takes your own element</figcaption>
      <Chart label="How a request travels" data={SERVICES} x="service" className="h-96">
        <ChartNetwork links={CALLS} flow sizes={[72, 72]}>{#snippet node({ row, active })}<span class="flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap {active ? 'border-zinc-900 bg-zinc-900 text-white' : 'border-zinc-300 bg-white'}"><span aria-hidden="true">{row.icon}</span>{row.service}</span>{/snippet}</ChartNetwork>
        <ChartTooltip>{#snippet children({ marks: [{ row }] })}{row.service} answers in {row.ms} ms{/snippet}</ChartTooltip>
      </Chart>
    </figure>
  </div>
</section>

<section id="ChartPie" data-component="ChartPie" class="demo">
  <h2 class="demo-title">ChartPie</h2>
  <div class="grid grid-cols-[repeat(auto-fill,minmax(min(100%,22rem),1fr))] gap-x-8 gap-y-10 [--chart-surface:white]">
    <figure class="variant"><figcaption>Pie chart: press a name in the legend to leave it out</figcaption>
      <Chart label="Devices" data={DEVICES} x="device" y="share" yFormat={(value) => `${value}%`} palette={HUES}><ChartLegend preset={ChartLegendPreset.RIGHT} toggle /><ChartPie>{#snippet label(slice)}{slice.share! > 0.08 ? percent(slice.share) : ""}{/snippet}</ChartPie><ChartTooltip /></Chart>
    </figure>
    <figure class="variant"><figcaption>Donut chart: inner makes the hole, center fills it and follows the pointer</figcaption>
      <Chart label="Devices" data={DEVICES} x="device" y="share" yFormat={(value) => `${value}%`} palette={HUES} hover={ChartHover.LIFT}>
        <ChartPie inner={0.68} corner={0.03} labelAt="outside">
          {#snippet label(slice)}{slice.name}{/snippet}
          {#snippet center(slice)}<b class="text-2xl">{slice?.label ?? "8,214"}</b><span class="text-xs text-zinc-500">{slice?.name ?? "visits today"}</span>{/snippet}
        </ChartPie>
      </Chart>
    </figure>
    <figure class="variant"><figcaption>Gauge: start, end, total and track</figcaption>
      <Chart label="Disk used" data={[{ name: "Used", used: 68 }]} x="name" y="used" palette={HUES} className="h-44">
        <ChartPie inner={0.76} start={-110} end={110} total={100} track corner={0.12}>{#snippet center()}<b class="text-3xl">68%</b><span class="text-xs text-zinc-500">of 512 GB used</span>{/snippet}</ChartPie>
      </Chart>
    </figure>
    <figure class="variant"><figcaption>Two rings: two ChartPie layers of different inner and outer</figcaption>
      <Chart label="Devices and systems" palette={HUES} transition={ChartTransition.TRACE}>
        <ChartPie data={DEVICES} x="device" y="share" inner={0.35} outer={0.68}>{#snippet label(slice)}{slice.share! > 0.08 ? slice.name : ""}{/snippet}</ChartPie>
        <ChartPie data={PHONES} x="system" y="share" inner={0.72} color={(row) => `color-mix(in oklab, ${DEVICE_TONES[row.device]} 55%, white)`} />
        <ChartTooltip />
      </Chart>
    </figure>
  </div>
</section>

<section id="ChartTreemap" data-component="ChartTreemap" class="demo">
  <h2 class="demo-title">ChartTreemap</h2>
  <div class="grid grid-cols-[repeat(auto-fill,minmax(min(100%,22rem),1fr))] gap-x-8 gap-y-10 [--chart-surface:white]">
    <figure class="variant"><figcaption>Treemap: y sets the area and colorBy groups the tiles</figcaption>
      <Chart label="Storage" data={FILES} x="name" y="size" yFormat={(value) => `${value} GB`} palette={HUES}><ChartLegend toggle /><ChartTreemap colorBy="kind" label /><ChartTooltip /></Chart>
    </figure>
    <figure class="variant"><figcaption>tile: your own markup in each area</figcaption>
      <Chart label="Storage" data={FILES} x="name" y="size" yFormat={(value) => `${value} GB`} transition={ChartTransition.SPRING}>
        <ChartTreemap>{#snippet tile(tile)}<div class="absolute inset-0.5 flex flex-col justify-between overflow-hidden rounded-xl p-2 text-xs {tile.active ? 'bg-indigo-600 text-white' : 'bg-indigo-100 text-indigo-950'}"><b class="truncate">{tile.heading}</b>{#if tile.share! > 0.07}<span class="tabular-nums">{tile.label}</span>{/if}</div>{/snippet}</ChartTreemap>
      </Chart>
    </figure>
  </div>
</section>

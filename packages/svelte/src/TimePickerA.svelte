<script lang="ts" module>
  export type { TimeStep, TimeUnit } from "./_internal/time_format";
</script>

<script lang="ts">
  import { readTime, timeLayout, timeSteps, unitStep, writeTime, type TimeParts, type TimeStep, type TimeUnit } from "./_internal/time_format";
  import {
    UNIT_LABELS, ZERO, clockHand, clockMarkActive, clockMarks, clockPick, clockStep, clockText, clockTicks, clockValue, dialUnits, markGap, withMeridiem,
    type DialUnit
  } from "./_internal/time_picker";
  import { ify, twId } from "./utils";

  export let value: string | undefined = undefined;
  export let format: string = "HH:mm";
  export let minuteStep: TimeStep = 1;
  export let secondStep: TimeStep = 1;
  export let label: string | undefined = undefined;
  export let formId: string | undefined = undefined;
  export let className: string | undefined = undefined;
  export let headClass: string | undefined = undefined;
  export let faceClass: string | undefined = undefined;
  export let unitLabel: (unit: TimeUnit) => string = (unit) => UNIT_LABELS[unit];
  export let oninput: ((time: string) => void) | undefined = undefined;
  export let onchange: ((time: string) => void) | undefined = undefined;

  const id = twId("time-picker", label, formId);
  let face: SVGSVGElement;
  let dragging = false;
  let unit: DialUnit = "hour";
  let time: TimeParts = readTime(value ?? "") ?? ZERO;
  let picked = value !== undefined && value !== "";

  $: if (value !== undefined) {
    time = readTime(value) ?? ZERO;
    picked = value !== "";
  }
  $: layout = timeLayout(format);
  $: dials = dialUnits(layout);
  $: if (!dials.includes(unit)) unit = dials[0];
  $: twelve = layout.twelve;
  $: step = unitStep(unit, timeSteps(minuteStep, secondStep));
  $: marks = clockMarks(unit, twelve, step);
  $: ticks = clockTicks(unit, step);
  $: hand = clockHand(unit, time, twelve);

  function set(next: TimeParts, done: boolean) {
    time = next;
    picked = true;
    const text = writeTime(next, format);
    oninput?.(text);
    if (done) onchange?.(text);
  }

  function aim(event: PointerEvent) {
    const box = face.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * 200 - 100;
    const y = ((event.clientY - box.top) / box.height) * 200 - 100;
    return clockPick(unit, x, y, time, twelve, step);
  }

  function pressed(event: PointerEvent) {
    face.setPointerCapture(event.pointerId);
    dragging = true;
    set(aim(event), false);
  }

  function moved(event: PointerEvent) {
    if (dragging) set(aim(event), false);
  }

  function released(event: PointerEvent) {
    if (!dragging) return;
    dragging = false;
    set(aim(event), true);
    const next = dials[dials.indexOf(unit) + 1];
    if (next) unit = next;
  }

  function keyed(event: KeyboardEvent) {
    const big = unit === "hour" ? 5 : markGap(step);
    const delta = event.key === "ArrowUp" || event.key === "ArrowRight" ? step
      : event.key === "ArrowDown" || event.key === "ArrowLeft" ? -step
      : event.key === "PageUp" ? big
      : event.key === "PageDown" ? -big
      : 0;
    if (delta) {
      event.preventDefault();
      set(clockStep(unit, time, delta, step), true);
    } else if (event.key === "Enter") {
      event.preventDefault();
      unit = dials[(dials.indexOf(unit) + 1) % dials.length];
    }
  }
</script>

<div class={ify("time-picker-a", className)} role="group" aria-label={label}>
  <div class={ify("time-picker-a-head", headClass)}>
    {#each dials as dial, at (dial)}
      {#if at > 0}<span aria-hidden="true">:</span>{/if}
      <button type="button" class="time-picker-a-segment" aria-pressed={dial === unit} aria-label={unitLabel(dial)} onclick={() => (unit = dial)}>
        {picked ? clockText(dial, time, twelve) : "--"}
      </button>
    {/each}
    {#if twelve}
      <div class="time-picker-a-meridiem" role="radiogroup" aria-label={unitLabel("meridiem")}>
        <button type="button" role="radio" aria-checked={picked && time.hour < 12} onclick={() => set(withMeridiem(time, false), true)}>{layout.upper ? "AM" : "am"}</button>
        <button type="button" role="radio" aria-checked={picked && time.hour >= 12} onclick={() => set(withMeridiem(time, true), true)}>{layout.upper ? "PM" : "pm"}</button>
      </div>
    {/if}
  </div>
  <svg bind:this={face} viewBox="-100 -100 200 200" class={ify("time-face", faceClass)} role="slider" tabindex="0" id="{id}-{unit}"
    aria-label={unitLabel(unit)} aria-valuemin={0} aria-valuemax={unit === "hour" ? 23 : 60 - step} aria-valuenow={clockValue(unit, time)}
    aria-valuetext={clockText(unit, time, twelve)} data-unit={unit}
    onpointerdown={pressed} onpointermove={moved} onpointerup={released} onpointercancel={() => (dragging = false)} onkeydown={keyed}>
    <circle r="96" class="time-face-dial" />
    {#if picked}
      <line x1="0" y1="0" x2={hand.radius * Math.sin((hand.angle * Math.PI) / 180)} y2={-hand.radius * Math.cos((hand.angle * Math.PI) / 180)} class="time-face-hand" />
      <circle cx={hand.radius * Math.sin((hand.angle * Math.PI) / 180)} cy={-hand.radius * Math.cos((hand.angle * Math.PI) / 180)} r="14" class="time-face-knob" />
    {/if}
    <circle r="2.5" class="time-face-pivot" />
    {#each ticks as tick (tick.value)}
      <circle cx={tick.x} cy={tick.y} r="2" class="time-face-tick" data-active={(picked && tick.value === clockValue(unit, time)) || undefined} />
    {/each}
    {#each marks as mark (mark.text)}
      <text x={mark.x} y={mark.y} class={mark.inner ? "time-face-number time-face-inner" : "time-face-number"}
        data-active={(picked && clockMarkActive(unit, mark, time, twelve)) || undefined}>{mark.text}</text>
    {/each}
  </svg>
</div>

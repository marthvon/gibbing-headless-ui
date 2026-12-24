<script lang="ts" module>
  export type { CalendarPickerProps } from "../_internal/calendar";
</script>

<script lang="ts">
  import { onDestroy } from "svelte";
  import DropdownB from "../DropdownB.svelte";
  import TimeWheel from "../_private/TimeWheel.svelte";
  import { wheelOptions } from "../_internal/calendar";
  import { DropdownBPreset } from "../presets.client";
  import { ify } from "../utils";

  export let unit: "month" | "year";
  export let value: number;
  export let text: string;
  export let onpick: (value: number) => void;
  export let locale: string | undefined = undefined;
  export let className: string | undefined = undefined;
  export let from: number | undefined = undefined;
  export let to: number | undefined = undefined;
  export let label: string | undefined = undefined;
  export let preset: DropdownBPreset = DropdownBPreset.BOTTOM;
  export let menuClass: string | undefined = undefined;
  export let wheelClass: string | undefined = undefined;
  export let optionClass: string | undefined = undefined;

  let open = false;
  let pending: number | undefined;
  let settle: ReturnType<typeof setTimeout> | undefined;

  $: options = wheelOptions(unit, locale, value, from, to);
  $: items = options.map((option) => option.text);
  $: index = options.findIndex((option) => option.value === (pending ?? value));
  onDestroy(() => clearTimeout(settle));

  function pick(at: number) {
    pending = options[at]?.value;
    clearTimeout(settle);
    settle = setTimeout(() => {
      const next = pending;
      pending = undefined;
      if (next !== undefined && next !== value) onpick(next);
    }, 150);
  }
</script>

<DropdownB bind:open {preset} className="calendar-wheel" triggerClass={ify("calendar-wheel-trigger", className)} menuClass={ify("calendar-wheel-menu", menuClass)}>
  {#snippet children()}{text}{/snippet}
  {#snippet menu()}
    <div class="time-wheels">
      <TimeWheel {items} {index} label={label ?? (unit === "month" ? "Month" : "Year")} visible={open} {wheelClass} {optionClass} onpick={pick} />
    </div>
  {/snippet}
</DropdownB>

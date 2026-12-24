<script lang="ts">
  import { onMount } from "svelte";
  import { fullTime, relativeTime, subscribeClock, toDate } from "../_internal/activity";
  import { ify } from "../utils";

  export let at: string | number | Date;
  export let locale: string | undefined = undefined;
  export let format: ((date: Date, now: Date) => string) | undefined = undefined;
  export let className: string | undefined = undefined;

  let now = Date.now();

  $: date = toDate(at);
  $: valid = !Number.isNaN(date.getTime());
  $: text = valid ? (format ?? ((value: Date, current: Date) => relativeTime(value, current, locale)))(date, new Date(now)) : "";

  onMount(() => {
    now = Date.now();
    return subscribeClock(() => (now = Date.now()));
  });
</script>

{#if valid}<time class={ify("activity-time", className)} datetime={date.toISOString()} title={fullTime(date, locale)}>{text}</time>{/if}

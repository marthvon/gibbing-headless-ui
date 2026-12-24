<script lang="ts">
  import type { Snippet } from "svelte";
  import ActivityTime from "./ActivityTime.svelte";
  import { ify } from "../utils";

  export let at: string | number | Date | undefined = undefined;
  export let locale: string | undefined = undefined;
  export let format: ((date: Date, now: Date) => string) | undefined = undefined;
  export let className: string | undefined = undefined;
  export let bodyClass: string | undefined = undefined;
  export let children: Snippet | undefined = undefined;
  export let body: Snippet | undefined = undefined;
</script>

<div class={ify("activity-entry", className)}>
  <div class="activity-entry-line">
    {#if children}<div class="activity-entry-text">{@render children()}</div>{/if}
    {#if at !== undefined}<ActivityTime {at} {locale} {format} className="activity-entry-time" />{/if}
  </div>
  {#if body}<div class={ify("activity-entry-body", bodyClass)}>{@render body()}</div>{/if}
</div>

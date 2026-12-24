<script lang="ts">
  import { initials } from "../_internal/activity";
  import { ify } from "../utils";

  export let name: string;
  export let src: string | undefined = undefined;
  export let className: string | undefined = undefined;

  let broken: string | undefined = undefined;

  $: shown = src !== undefined && src !== broken;
</script>

<span class={ify("activity-avatar", className)} title={name} aria-hidden="true">
  {#if shown}<img class="activity-avatar-image" {src} alt="" onerror={() => (broken = src)} />{:else}{initials(name)}{/if}
</span>

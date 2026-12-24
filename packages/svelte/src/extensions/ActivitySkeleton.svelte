<script lang="ts">
  import { ify } from "../utils";

  export let rows: number = 3;
  export let label: string = "Loading";
  export let className: string | undefined = undefined;
</script>

<div class={ify("activity-skeleton", className)} role="progressbar" aria-label={label}>
  {#each Array.from({ length: Math.max(0, rows) }, (_, at) => at) as at (at)}
    <div class="activity-skeleton-row">
      <span class="activity-skeleton-marker"></span>
      <span class="activity-skeleton-text"><span class="activity-skeleton-bar"></span><span class="activity-skeleton-bar"></span></span>
    </div>
  {/each}
</div>

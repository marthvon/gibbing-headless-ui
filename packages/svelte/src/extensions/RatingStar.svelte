<script lang="ts" module>
  export type { RatingIcon } from "../_internal/rating";
</script>

<script lang="ts">
  import { STAR_PATH } from "../_internal/rating";
  import { ify } from "../utils";

  export let filled: boolean = false;
  export let className: string | undefined = undefined;
</script>

<svg viewBox="0 0 24 24" aria-hidden="true" class={ify("rating-star", className)} data-filled={filled || undefined}>
  <path d={STAR_PATH} />
</svg>

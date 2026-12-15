<script lang="ts" module>
  export type { RatingIcon, RatingState } from "./_internal/rating";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import RatingStar from "./extensions/RatingStar.svelte";
  import { ratingFill, ratingState, type RatingIcon } from "./_internal/rating";
  import { ify, twId } from "./utils";

  export let value: number = 0;
  export let max: number = 5;
  export let onchange: ((value: number) => void) | undefined = undefined;
  export let formId: string | undefined = undefined;
  export let label: string = "Rating";
  export let name: string | undefined = undefined;
  export let itemLabel: (value: number, max: number) => string = (count, of) => `${count} of ${of}`;
  export let readonly: boolean = false;
  export let disabled: boolean = false;
  export let required: boolean = false;
  export let className: string | undefined = undefined;
  export let itemClass: string | undefined = undefined;
  export let icon: Snippet<[RatingIcon]> | undefined = undefined;

  const group = twId("rating", label, formId);
  let hover: number | null = null;

  $: shown = hover ?? value;
  $: fills = Array.from({ length: Math.max(0, Math.floor(max)) }, (_, at) => ratingFill(shown, at));

  function pick(next: number) {
    value = next;
    onchange?.(next);
  }
</script>

{#snippet face(at: number, fill: number)}
  {#if icon}{@render icon({ at, filled: fill >= 1 })}{:else}<RatingStar filled={fill >= 1} />{/if}
  {#if fill > 0 && fill < 1}
    <span class="rating-part" style:--rating-fill="{fill * 100}%">
      {#if icon}{@render icon({ at, filled: true })}{:else}<RatingStar filled />{/if}
    </span>
  {/if}
{/snippet}

{#if readonly}
  <div class={ify("rating", className)} role="img" aria-label="{label}: {itemLabel(value, max)}">
    {#each fills as fill, at (at)}
      <span class={ify("rating-item", itemClass)} data-state={ratingState(fill)}>{@render face(at, fill)}</span>
    {/each}
  </div>
{:else}
  <!-- svelte-ignore a11y_interactive_supports_focus -->
  <div class={ify("rating", className)} role="radiogroup" aria-label={label} onpointerleave={() => (hover = null)}>
    {#each fills as fill, at (at)}
      <label class={ify("rating-item", itemClass)} data-state={ratingState(fill)} onpointerenter={() => (hover = disabled ? null : at + 1)}>
        <input
          type="radio"
          class="sr-only"
          name={name ?? group}
          value={at + 1}
          checked={value === at + 1}
          {disabled}
          {required}
          aria-label={itemLabel(at + 1, max)}
          onchange={() => pick(at + 1)}
        />
        {@render face(at, fill)}
      </label>
    {/each}
  </div>
{/if}

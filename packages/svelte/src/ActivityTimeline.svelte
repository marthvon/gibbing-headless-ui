<script lang="ts" module>
  export type { ActivityData, ActivityFooterCtx, ActivityGroup } from "./_internal/activity";
</script>

<script lang="ts" generics="T extends ActivityData = ActivityData">
  import { onDestroy, onMount, type Snippet } from "svelte";
  import ActivityEntry from "./extensions/ActivityEntry.svelte";
  import ActivityMarker from "./extensions/ActivityMarker.svelte";
  import { activityDay, groupItems, untilTomorrow, type ActivityData, type ActivityFooterCtx, type ActivityGroup } from "./_internal/activity";
  import { EndWatch, listShape } from "./_internal/end_watch";
  import { ActivityPreset } from "./presets.client";
  import { ify, twId, type Content } from "./utils";

  export let items: readonly T[];
  export let label: string | undefined = undefined;
  export let locale: string | undefined = undefined;
  export let preset: ActivityPreset = ActivityPreset.TIMELINE;
  export let group: ((item: T) => string) | false = activityDay;
  export let loading: boolean = false;
  export let hasNext: boolean = true;
  export let threshold: number = 200;
  export let onmore: (() => void) | undefined = undefined;
  export let className: string | undefined = undefined;
  export let groupClass: string | undefined = undefined;
  export let headingClass: string | undefined = undefined;
  export let listClass: string | undefined = undefined;
  export let itemClass: string | ((item: T) => string | false | null | undefined) | undefined = undefined;
  export let entry: Snippet<[T, number]> | undefined = undefined;
  export let marker: Snippet<[T]> | undefined = undefined;
  export let heading: Snippet<[ActivityGroup<T>]> | undefined = undefined;
  export let placeholder: Snippet | undefined = undefined;
  export let end: Content | undefined = undefined;
  export let empty: Content | undefined = undefined;
  export let footer: Snippet<[ActivityFooterCtx]> | undefined = undefined;

  const baseId = twId("activity");
  const watch = new EndWatch(() => onmore?.());
  let sentinel: HTMLDivElement | undefined;
  let today = new Date();

  $: ended = !onmore || !hasNext;
  $: groups = groupItems(items, group, locale, today);
  $: reach = Math.max(1, threshold);
  $: watch.attach(sentinel);
  $: watch.update(listShape(items, (item) => item.id), !ended && !loading);
  $: footerCtx = { loading, ended, more: () => watch.more() };
  $: classOf = (item: T) => (typeof itemClass === "function" ? itemClass(item) : itemClass);

  onMount(() => {
    let timer = setTimeout(function roll() {
      today = new Date();
      timer = setTimeout(roll, untilTomorrow());
    }, untilTomorrow());
    return () => clearTimeout(timer);
  });

  onDestroy(() => watch.stop());
</script>

<div class={ify("activity", preset, className)} aria-busy={loading || undefined} data-placeholder={loading && placeholder ? "" : undefined}>
  {#each groups as section, index (section.id)}
    <section class={ify("activity-group", groupClass)}>
      {#if section.key}
        <div id="{baseId}-{index}" class={ify("activity-heading", headingClass)}>
          {#if heading}{@render heading(section)}{:else}<h3 class="activity-day">{section.label}</h3>{/if}
        </div>
      {/if}
      <ol class={ify("activity-items", listClass)} aria-labelledby={section.key ? `${baseId}-${index}` : undefined} aria-label={section.key ? undefined : label}>
        {#each section.items as item, at (item.id)}
          <li class={ify("activity-item", classOf(item))}>
            <div class="activity-item-marker">
              {#if marker}{@render marker(item)}{:else}<ActivityMarker color={item.color} />{/if}
            </div>
            <div class="activity-item-content">
              {#if entry}{@render entry(item, section.start + at)}{:else}<ActivityEntry at={item.at} {locale}>{item.label ?? ""}</ActivityEntry>{/if}
            </div>
          </li>
        {/each}
      </ol>
    </section>
  {/each}
  <div bind:this={sentinel} class="activity-sentinel" aria-hidden="true" style:height="{reach}px" style:margin-top="-{reach}px"></div>
  {#if loading && placeholder}<div class="activity-placeholder">{@render placeholder()}</div>{/if}
  {#if ended && !loading}
    {#if items.length === 0}
      {#if typeof empty === "function"}{@render empty()}{:else if empty}<p class="activity-empty">{empty}</p>{/if}
    {:else if typeof end === "function"}{@render end()}{:else if end}<p class="activity-end">{end}</p>{/if}
  {/if}
  {#if footer}{@render footer(footerCtx)}{/if}
</div>

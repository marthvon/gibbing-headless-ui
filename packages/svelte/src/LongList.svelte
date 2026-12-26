<script lang="ts" module>
  import type { Snippet } from "svelte";

  export type LongListChunk<T> = { skeleton: Snippet; items: Promise<readonly T[]> };
</script>

<script lang="ts" generics="T">
  import { onDestroy } from "svelte";
  import { EndWatch, listShape } from "./_internal/end_watch";
  import { LongListPreset } from "./presets.client";
  import { ify, type Content } from "./utils";

  export let items: readonly T[] = [];
  export let itemKey: (item: T, index: number) => string | number = (_item, index) => index;
  export let label: string | undefined = undefined;
  export let preset: LongListPreset = LongListPreset.VERTICAL;
  export let load: ((loaded: readonly T[]) => LongListChunk<T> | null | undefined | false) | undefined = undefined;
  export let threshold: number = 400;
  export let className: string | undefined = undefined;
  export let listClass: string | undefined = undefined;
  export let itemClass: string | ((item: T) => string | false | null | undefined) | undefined = undefined;
  export let item: Snippet<[T, number]>;
  export let failure: Snippet<[unknown, () => void]> | undefined = undefined;
  export let end: Content | undefined = undefined;
  export let empty: Content | undefined = undefined;

  const watch = new EndWatch(() => ask());
  let sentinel: HTMLDivElement | undefined;
  let loaded: readonly T[] = [];
  let chunk: LongListChunk<T> | undefined;
  let failed: { error: unknown } | undefined;
  let done = false;
  let alive = true;

  $: all = loaded.length ? [...items, ...loaded] : items;
  $: ended = !load || done;
  $: reach = Math.max(1, threshold);
  $: watch.attach(sentinel);
  $: watch.update(listShape(all, itemKey), !ended && !chunk && !failed);
  $: classOf = (entry: T) => (typeof itemClass === "function" ? itemClass(entry) : itemClass);

  onDestroy(() => {
    alive = false;
    watch.stop();
  });

  function ask() {
    if (!load || chunk || failed || done) return;
    const next = load(all);
    if (!next) {
      done = true;
      return;
    }
    chunk = next;
    next.items.then(
      (more) => {
        if (!alive || chunk !== next) return;
        chunk = undefined;
        if (more.length === 0) done = true;
        else loaded = [...loaded, ...more];
      },
      (error: unknown) => {
        if (!alive || chunk !== next) return;
        chunk = undefined;
        failed = { error };
      }
    );
  }

  function retry() {
    failed = undefined;
    ask();
  }
</script>

<div class={ify("long-list", preset, className)}>
  <ul class={ify("long-list-items", listClass)} aria-label={label} aria-busy={chunk ? true : undefined} style:--long-list-count={all.length}>
    {#each all as entry, index (itemKey(entry, index))}
      <li class={ify("long-list-item", classOf(entry))}>{@render item(entry, index)}</li>
    {/each}
    {#if chunk}<li class="long-list-pending" aria-hidden="true">{@render chunk.skeleton()}</li>{/if}
  </ul>
  <div bind:this={sentinel} class="long-list-sentinel" aria-hidden="true" style:--long-list-reach="{reach}px"></div>
  {#if failed && failure}{@render failure(failed.error, retry)}{/if}
  {#if ended && !chunk}
    {#if all.length === 0}
      {#if typeof empty === "function"}{@render empty()}{:else if empty}<p class="long-list-empty">{empty}</p>{/if}
    {:else if typeof end === "function"}{@render end()}{:else if end}<p class="long-list-end">{end}</p>{/if}
  {/if}
</div>

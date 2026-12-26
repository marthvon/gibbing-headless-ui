<script lang="ts" module>
  export type { SortableMessages, SortableMove, SortablePlace } from "./_internal/sortable";
  export type SortableHandle = {
    "data-sortable-handle"?: string;
    draggable?: "true";
    tabindex: 0 | -1;
    role?: "button";
    "aria-describedby"?: string;
    "aria-pressed"?: boolean;
  };
  export type SortableItemContext = { index: number; handle: SortableHandle; lifted: boolean };
  export type SortableGhostContext = { index: number; width: number; height: number };
</script>

<script lang="ts" generics="T">
  import { onDestroy, onMount, type Snippet } from "svelte";
  import { SortablePreset } from "./presets.client";
  import { insertAt, reorder } from "./_internal/reorder";
  import { SortableController, defaultMessages, preview, sortableHub, type SortableDrag, type SortableEntry, type SortableList, type SortableMessages, type SortableMove } from "./_internal/sortable";
  import { ify, twId, type Content } from "./utils";

  export let label: string;
  export let items: readonly T[];
  export let itemKey: (item: T) => string | number;
  export let itemLabel: (item: T) => string = (entry) => String(itemKey(entry));
  export let name: string | undefined = undefined;
  export let group: string | undefined = undefined;
  export let preset: SortablePreset = SortablePreset.VERTICAL;
  export let edge: number = 48;
  export let messages: Partial<SortableMessages<T>> | undefined = undefined;
  export let className: string | undefined = undefined;
  export let listClass: string | undefined = undefined;
  export let itemClass: string | ((item: T, index: number) => string | false | null | undefined) | undefined = undefined;
  export let item: Snippet<[T, SortableItemContext]>;
  export let ghost: Snippet<[T, SortableGhostContext]> | undefined = undefined;
  export let empty: Content | undefined = undefined;
  export let onmove: ((move: SortableMove<T>) => void) | undefined = undefined;

  const instructionsId = twId("sortable", label);
  let root: HTMLDivElement;
  let list: HTMLUListElement;
  let spoken = "";
  let drag: SortableDrag | null = sortableHub.drag;

  $: listName = name ?? label;
  $: axis = preset === SortablePreset.HORIZONTAL ? ("x" as const) : ("y" as const);
  $: words = { ...defaultMessages(itemLabel), ...messages } as SortableMessages<T>;
  $: entries = preview(items, itemKey, listName, drag);
  $: blank = !entries.some((entry) => entry.kind !== "hidden");
  $: classOf = (entry: T, index: number) => (typeof itemClass === "function" ? itemClass(entry, index) : itemClass);

  const self: SortableList = {
    name: () => listName,
    group: () => group,
    label: () => label,
    axis: () => axis,
    edge: () => edge,
    root: () => root ?? null,
    items: () => list ?? null,
    keys: () => items.map((entry) => String(itemKey(entry))),
    itemOf: (key) => items.find((entry) => String(itemKey(entry)) === key),
    messages: () => words,
    say: (text) => (spoken = spoken.endsWith("\u00a0") ? text : `${text}\u00a0`),
    release: (move) => {
      items = move.from.list === move.to.list ? reorder(items, move) : items.filter((entry) => String(itemKey(entry)) !== move.key);
      onmove?.(move as SortableMove<T>);
    },
    receive: (move) => {
      items = insertAt(items, move.to.index, move.item as T);
    },
  };
  const controller = new SortableController(self);

  onMount(() => {
    const stops = [sortableHub.register(self), sortableHub.subscribe(() => (drag = sortableHub.drag))];
    return () => stops.forEach((stop) => stop());
  });
  onDestroy(() => controller.stop());

  function context(entry: SortableEntry<T>): SortableItemContext {
    const lifted = entry.kind === "lifted";
    return {
      index: entry.index,
      handle: { "data-sortable-handle": entry.key, draggable: "true", tabindex: 0, role: "button", "aria-describedby": instructionsId, "aria-pressed": lifted },
      lifted,
    };
  }
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div bind:this={root} class={ify("sortable", preset, className)} data-sortable-list
  onpointerdown={(event) => controller.pointerdown(event)} onkeydown={(event) => controller.keydown(event)} onfocusout={(event) => controller.focusout(event)}
  ondragstart={(event) => controller.dragstart(event)} ondragenter={(event) => controller.dragover(event)} ondragover={(event) => controller.dragover(event)}
  ondrop={(event) => controller.drop(event)} ondragend={() => controller.dragend()}>
  <ul bind:this={list} class={ify("sortable-items", listClass)} aria-label={label}>
    {#each entries as entry (entry.key)}
      {#if entry.kind === "ghost"}
        {#if ghost}
          <li class="sortable-ghost" data-sortable-ghost aria-hidden="true">{@render ghost(entry.item, { index: entry.index, width: entry.width, height: entry.height })}</li>
        {:else}
          <li class="sortable-ghost sortable-ghost-box" data-sortable-ghost aria-hidden="true"
            style:height={axis === "y" ? `${entry.height}px` : undefined} style:width={axis === "x" ? `${entry.width}px` : undefined}></li>
        {/if}
      {:else}
        <li class={ify("sortable-item", classOf(entry.item, entry.index))} data-sortable-item={entry.key} hidden={entry.kind === "hidden"} data-lifted={entry.kind === "lifted" ? "" : undefined}>
          {@render item(entry.item, context(entry))}
        </li>
      {/if}
    {/each}
  </ul>
  {#if blank}
    {#if typeof empty === "function"}{@render empty()}{:else if empty}<p class="sortable-empty">{empty}</p>{/if}
  {/if}
  <p id={instructionsId} hidden>{words.instructions}</p>
  <p class="sr-only" aria-live="assertive" aria-atomic="true">{spoken}</p>
</div>

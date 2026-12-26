<script lang="ts" module>
  import type { Snippet } from "svelte";
  export type { TreeData } from "./_internal/tree";
  export type TreeItem = {
    role: "treeitem";
    tabindex: 0 | -1;
    "aria-level": number;
    "aria-setsize": number;
    "aria-posinset": number;
    "aria-expanded": boolean | undefined;
    "aria-selected": true | undefined;
    "data-tree-item": string;
  };
  export type TreeNodeContext<T> = {
    node: T;
    item: TreeItem;
    depth: number;
    branch: boolean;
    expanded: boolean;
    selected: boolean;
    toggle: (open?: boolean) => void;
    select: () => void;
    children: Snippet | undefined;
  };
</script>

<script lang="ts" generics="T extends TreeData<T>">
  import { onDestroy, tick } from "svelte";
  import { TypeAhead, focusItem, itemOf, tabStop, treeKey, visibleRows, withOpen, type TreeData } from "./_internal/tree";
  import { ify } from "./utils";

  export let label: string;
  export let nodes: readonly T[];
  export let expanded: readonly string[] = [];
  export let selected: string | undefined = undefined;
  export let className: string | undefined = undefined;
  export let groupClass: string | undefined = undefined;
  export let node: Snippet<[TreeNodeContext<T>]> | undefined = undefined;
  export let onexpand: ((expanded: string[], node: T, open: boolean) => void) | undefined = undefined;
  export let onselect: ((node: T) => void) | undefined = undefined;

  let root: HTMLUListElement;
  let active: string | undefined;
  const typeahead = new TypeAhead();
  onDestroy(() => typeahead.stop());

  $: open = new Set(expanded);
  $: rows = visibleRows(nodes, open);
  $: stop = tabStop(rows, nodes, active, selected);
  $: view = { open, stop, selected };

  function setOpen(entries: readonly T[], shown: boolean) {
    const changed = entries.filter((entry) => open.has(entry.id) !== shown);
    if (!changed.length) return;
    let next = [...expanded];
    for (const entry of changed) {
      next = withOpen(next, [entry.id], shown);
      onexpand?.(next, entry, shown);
    }
    expanded = next;
  }

  function select(entry: T) {
    active = entry.id;
    selected = entry.id;
    onselect?.(entry);
  }

  async function focus(id: string) {
    active = id;
    await tick();
    focusItem(root, id);
  }

  function context(entry: T, depth: number, index: number, count: number, children: Snippet, state: typeof view): TreeNodeContext<T> {
    const branch = !!entry.children;
    const shown = branch && state.open.has(entry.id);
    return {
      node: entry,
      item: {
        role: "treeitem",
        tabindex: entry.id === state.stop ? 0 : -1,
        "aria-level": depth + 1,
        "aria-setsize": count,
        "aria-posinset": index + 1,
        "aria-expanded": branch ? shown : undefined,
        "aria-selected": entry.id === state.selected ? true : undefined,
        "data-tree-item": entry.id,
      },
      depth,
      branch,
      expanded: shown,
      selected: entry.id === state.selected,
      toggle: (next?: boolean) => setOpen([entry], next ?? !open.has(entry.id)),
      select: () => select(entry),
      children: branch ? children : undefined,
    };
  }

  function pressed(event: KeyboardEvent) {
    const target = event.target;
    if (!(target instanceof HTMLElement) || !target.hasAttribute("data-tree-item") || event.altKey || event.ctrlKey || event.metaKey) return;
    const id = target.dataset.treeItem!;
    if (event.key.length === 1 && event.key !== " " && event.key !== "*") {
      const found = typeahead.find(event.key, rows, id);
      if (found !== undefined) focus(found);
      return;
    }
    const move = treeKey(event.key, rows, id, open);
    if (!move) return;
    event.preventDefault();
    const row = rows.find((entry) => entry.node.id === id);
    if (move.expand) setOpen(rows.filter((entry) => move.expand!.includes(entry.node.id)).map((entry) => entry.node), true);
    if (move.collapse && row) setOpen([row.node], false);
    if (move.select && row) select(row.node);
    if (move.focus !== undefined) focus(move.focus);
  }

  function clicked(event: MouseEvent) {
    const item = itemOf(root, event.target);
    const row = item && rows.find((entry) => entry.node.id === item.dataset.treeItem);
    if (row) select(row.node);
  }

  function entered(event: FocusEvent) {
    const item = itemOf(root, event.target);
    if (item) active = item.dataset.treeItem;
  }
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<ul bind:this={root} role="tree" aria-label={label} class={ify("tree", className)} onkeydown={pressed} onclick={clicked} onfocusin={entered}>
  {#snippet defaultNode({ node: entry, item, branch, expanded: shown, toggle, children }: TreeNodeContext<T>)}
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <div {...item} class="tree-row" onclick={branch ? () => toggle() : undefined}>
      <span class="tree-chevron" aria-hidden="true">
        {#if branch}<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 5 5 5-5 5" /></svg>{/if}
      </span>
      <span class="tree-label">{entry.label}</span>
    </div>
    {#if shown && children}{@render children()}{/if}
  {/snippet}
  {#snippet level(entries: readonly T[], depth: number)}
    {#each entries as entry, index (entry.id)}
      {#snippet children()}
        <ul role="group" class={ify("tree-group", groupClass)}>{@render level(entry.children ?? [], depth + 1)}</ul>
      {/snippet}
      <li role="none" class="tree-node" style:--tree-depth={depth}>{@render (node ?? defaultNode)(context(entry, depth, index, entries.length, children, view))}</li>
    {/each}
  {/snippet}
  {@render level(nodes, 0)}
</ul>

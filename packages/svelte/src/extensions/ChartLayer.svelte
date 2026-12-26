<script lang="ts" module>
  export type ChartSpace<T = any> = {
    x: (value: ChartValue) => number;
    y: (value: ChartValue) => number;
    width: number;
    height: number;
    active: ChartActive<T> | null;
  };
</script>

<script lang="ts" generics="T = any">
  import type { Snippet } from "svelte";
  import type { ChartValue } from "../_internal/chart";
  import { chartLayer, useChart } from "../_internal/chart_context";
  import { activeOf, type ChartActive } from "../_internal/chart_frame";
  import ChartSheet from "../_private/ChartSheet.svelte";
  import { ify } from "../utils";

  export let className: string | undefined = undefined;
  export let children: Snippet<[ChartSpace<T>]>;

  const frame = useChart();
  const { view, hover, size } = frame;
  const build = () => ({ marks: [] });
  let element: HTMLDivElement;
  const { id, place } = chartLayer(frame, () => element);
  place({ kind: "custom", mark: "", quiet: true, build });
</script>

<ChartSheet view={$view} layer={$view?.layers.get(id)} bind:element className={ify("chart-custom", className)}>
  {#if $view}{@render children({ x: $view.x.at, y: $view.y.at, width: $size.width, height: $size.height, active: activeOf($view, $hover) })}{/if}
</ChartSheet>

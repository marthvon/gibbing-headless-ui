<script lang="ts">
  import { createEventDispatcher } from "svelte";
  import { formatValue, labelWidth, snapValue } from "./_internal/slider";
  import { disable, ify, twId } from "./utils";

  const TAP_SLOP = 8;

  function findPercent(min: number, curr: number, max: number) {
    return (curr - min) / (max - min);
  }
  function findFraction(x: number, rect: DOMRect) {
    return (x - rect.left) / rect.width;
  }

  export let formId: string | undefined = undefined;
  export let label: string | undefined = undefined;
  export let max: number;
  export let min: number = 0;
  export let step: number = 1;
  export let className: string | undefined = undefined;
  export let trackClass: string | undefined = undefined;
  export let thumbClass: string | undefined = undefined;
  export let backtrackClass: string | undefined = undefined;
  export let labelPos: "i" | "o" | undefined = undefined;
  export let labelClass: string | undefined = undefined;
  export let labelParse: ((n: number) => string) | undefined = undefined;

  const dispatch = createEventDispatcher<{ input: Event; change: string | undefined }>();
  const id = twId("dual-slider", label, formId);

  let internalRefEl: HTMLInputElement | undefined = undefined;
  export { internalRefEl as ref };

  let sliderEl: HTMLButtonElement;
  let sliderRect: DOMRect | undefined;
  let touchIds: [number | null, number | null] = [null, null];
  let left_thumb_pos = min;
  let right_thumb_pos = max;
  let dragging = false;

  function measure() {
    if(!sliderEl) return false;
    sliderRect = sliderEl.getBoundingClientRect();
    return true;
  }

  function createThumbHandlers(self: number, setter: (value: number) => void) {
    let tap: { x: number; y: number } | null = null;
    function handleMouseMove(e: MouseEvent | Touch) {
      if(sliderRect == undefined) return;
      const value = snapValue(findFraction(e.clientX, sliderRect), min, max, step);
      const valSplit = internalRefEl?.value ? internalRefEl.value.split(",") : [String(min), String(max)];
      const limit = Number(valSplit[(self + 1) % 2]);
      if(self ? value <= limit : value >= limit) return;
      valSplit[self] = String(value);
      internalRefEl && (internalRefEl.value = valSplit.join(","));
      setter(value);
      e instanceof MouseEvent && dispatch("input", e);
    }
    function handleMouseDrag(e: MouseEvent) {
      dragging = true;
      handleMouseMove(e);
    }
    function handleMouseUp() {
      dragging = false;
      document.removeEventListener("mousemove", handleMouseDrag);
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("visibilitychange", handleMouseUp);
      window.removeEventListener("blur", handleMouseUp);
      dispatch("change", internalRefEl?.value);
    }
    function handleMouseDown(e: MouseEvent) {
      e.preventDefault();
      if(!measure()) return;
      document.addEventListener("mousemove", handleMouseDrag);
      document.addEventListener("mouseup", handleMouseUp);
      document.addEventListener("visibilitychange", handleMouseUp);
      window.addEventListener("blur", handleMouseUp);
    }
    function grabTouch(touch: Touch, onTrack: boolean) {
      if(touchIds[self] !== null || !measure()) return;
      touchIds[self] = touch.identifier;
      tap = onTrack ? { x: touch.clientX, y: touch.clientY } : null;
      document.addEventListener("touchmove", handleTouchMove);
      document.addEventListener("touchend", handleTouchEnd);
      document.addEventListener("touchcancel", handleTouchEnd);
      document.addEventListener("visibilitychange", handleTouchEnd);
      window.addEventListener("blur", handleTouchEnd);
    }
    function releaseTouch() {
      touchIds[self] = null;
      tap = null;
      dragging = touchIds.some((id) => id !== null);
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("touchend", handleTouchEnd);
      document.removeEventListener("touchcancel", handleTouchEnd);
      document.removeEventListener("visibilitychange", handleTouchEnd);
      window.removeEventListener("blur", handleTouchEnd);
    }
    function findTouch(touches: TouchList) {
      return Array.from(touches).find((touch) => touch.identifier === touchIds[self]);
    }
    function handleTouchMove(e: TouchEvent) {
      const touch = findTouch(e.touches);
      if(!touch) return;
      if(tap) {
        const dx = Math.abs(touch.clientX - tap.x), dy = Math.abs(touch.clientY - tap.y);
        if(Math.max(dx, dy) < TAP_SLOP) return;
        if(dy > dx) return releaseTouch();
        tap = null;
      }
      dragging = true;
      handleMouseMove(touch);
      dispatch("input", e);
    }
    function handleTouchEnd(e: Event) {
      if(tap && e.type !== "touchend") return releaseTouch();
      if("changedTouches" in e) {
        const touch = findTouch(e.changedTouches as TouchList);
        if(!touch) return;
        e.cancelable && e.preventDefault();
        if(tap) {
          handleMouseMove(touch);
          dispatch("input", e);
        }
      }
      releaseTouch();
      dispatch("change", internalRefEl?.value);
    }
    function handleTouchStart(e: TouchEvent) {
      e.preventDefault();
      grabTouch(e.changedTouches[0], false);
    }
    return [handleMouseDown, handleTouchStart, handleMouseMove, grabTouch] as const;
  }

  const [handleMinMouseDown, handleMinTouchStart, handleMinMouseMove, grabMinTouch] = createThumbHandlers(0, (v) => left_thumb_pos = v);
  const [handleMaxMouseDown, handleMaxTouchStart, handleMaxMouseMove, grabMaxTouch] = createThumbHandlers(1, (v) => right_thumb_pos = v);

  $: lp = findPercent(min, left_thumb_pos, max) * 100;
  $: rp = findPercent(min, right_thumb_pos, max) * 100;
  $: width = labelWidth(min, max, step, labelParse);

  function isNearMin(x: number) {
    return findFraction(x, sliderRect!) < (lp + rp) / 200;
  }

  function inferTrackMouseDown(e: MouseEvent) {
    e.preventDefault();
    if(!measure()) return;
    if(isNearMin(e.clientX))
      (handleMinMouseDown(e) as undefined) || handleMinMouseMove(e);
    else
      (handleMaxMouseDown(e) as undefined) || handleMaxMouseMove(e);
  }

  function inferTrackTouchStart(e: TouchEvent) {
    for(const touch of Array.from(e.changedTouches))
      if(measure()) (isNearMin(touch.clientX) ? grabMinTouch : grabMaxTouch)(touch, true);
  }

</script>

{#snippet core()}
  <div role="group" aria-label={label ?? "Dual range slider"} data-dragging={dragging || undefined} class={ify("layers items-center w-full select-none drag-none", labelPos || labelPos == "o" || className)}>
    <input {id} bind:this={internalRefEl} type="hidden" />
    <button type="button" aria-label="Range track" draggable={false} on:dragstart={disable} on:mousedown={inferTrackMouseDown} on:touchstart={inferTrackTouchStart}
      on:click={disable} bind:this={sliderEl} class={ify("layer slider-backtrack w-full select-none drag-none", backtrackClass)}></button>
    <div aria-hidden="true" draggable={false} style:margin-left={lp + "%"} style:width={(rp - lp) + "%"}
      class={ify("layer slider-track select-none drag-none pointer-events-none", trackClass)}></div>
    <button type="button" role="slider" aria-label={label ? label + " minimum" : "Minimum value"} aria-valuemin={min} aria-valuemax={right_thumb_pos} aria-valuenow={left_thumb_pos}
      draggable={false} on:dragstart={disable} on:mousedown={handleMinMouseDown} on:touchstart={handleMinTouchStart} on:click={disable}
      style:margin-left={lp + "%"} style:transform={"translateX(-" + lp + "%)"} class={ify("layer slider-thumb flex box select-none drag-none", thumbClass)}>
      {#if labelPos == "i"}<span class={ify("flex box slider-label-in", labelClass)}>{formatValue(left_thumb_pos, step, labelParse)}</span>{/if}
    </button>
    <button type="button" role="slider" aria-label={label ? label + " maximum" : "Maximum value"} aria-valuemin={left_thumb_pos} aria-valuemax={max} aria-valuenow={right_thumb_pos}
      draggable={false} on:dragstart={disable} on:mousedown={handleMaxMouseDown} on:touchstart={handleMaxTouchStart} on:click={disable}
      style:margin-left={rp + "%"} style:transform={"translateX(-" + rp + "%)"} class={ify("layer slider-thumb flex box select-none drag-none", thumbClass)}>
      {#if labelPos == "i"}<span class={ify("flex box slider-label-in", labelClass)}>{formatValue(right_thumb_pos, step, labelParse)}</span>{/if}
    </button>
  </div>
{/snippet}

{#if labelPos && labelPos == "o"}
  <div class={ify("flex", className)}>
    <span style:width={width} class={ify("slider-label-out text-left", labelClass)}>{formatValue(left_thumb_pos, step, labelParse)}</span>
    {@render core()}
    <span style:width={width} class={ify("slider-label-out text-right", labelClass)}>{formatValue(right_thumb_pos, step, labelParse)}</span>
  </div>
{:else}
  {@render core()}
{/if}

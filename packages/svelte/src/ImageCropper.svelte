<script lang="ts" module>
  export type { CropArea, CropCorner, CropMessages, CropOutput } from "./_internal/crop";
</script>

<script lang="ts">
  import { CORNERS, CropDrag, EDGES, cropRatio, defaultCropMessages, fitCrop, initialCrop, sameCrop, type CropArea, type CropMessages } from "./_internal/crop";
  import { ImageCropperPreset } from "./presets.client";
  import { ify, twId } from "./utils";

  export let src: string;
  export let alt: string;
  export let crop: CropArea | undefined = undefined;
  export let aspect: number | undefined = undefined;
  export let minSize: number = 0.05;
  export let preset: ImageCropperPreset = ImageCropperPreset.RECT;
  export let className: string | undefined = undefined;
  export let messages: Partial<CropMessages> | undefined = undefined;
  export let onchange: ((crop: CropArea) => void) | undefined = undefined;

  const descriptionId = twId("image-cropper");
  let stage: HTMLDivElement;
  let natural = { src: "", width: 0, height: 0 };
  let active = false;
  let spoken = "";
  const drag = new CropDrag(() => stage ?? null, () => crop, () => ({ ratio, min: minSize, shape: natural.width / natural.height || 1 }), change, (on) => (active = on));

  $: words = { ...defaultCropMessages(), ...messages } as CropMessages;
  $: shown = natural.src === src && natural.width > 0;
  $: ratio = shown ? cropRatio(aspect, natural) : undefined;
  $: refit(ratio);
  $: if (!crop && shown) change(initialCrop(ratio), false);

  function change(next: CropArea, keyboard: boolean) {
    if (keyboard) spoken = words.value(next);
    if (sameCrop(crop, next)) return;
    crop = next;
    onchange?.(next);
  }

  function refit(fraction: number | undefined) {
    if (crop && fraction) change(fitCrop(crop, fraction), false);
  }

  function loaded(event: Event) {
    const image = event.currentTarget as HTMLImageElement;
    natural = { src, width: image.naturalWidth, height: image.naturalHeight };
  }
</script>

<div class={ify("image-cropper", preset, className)}>
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div bind:this={stage} class="image-cropper-stage" onpointerdown={(event) => drag.down(event)} onpointermove={(event) => drag.move(event)}
    onpointerup={(event) => drag.up(event)} onpointercancel={(event) => drag.up(event)} onkeydown={(event) => drag.key(event)}>
    <img class="image-cropper-image" {src} {alt} draggable="false" onload={loaded} />
    {#if crop && shown}
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <div class="image-cropper-box" data-crop-box tabindex="0" role="group" aria-label={words.box} aria-describedby={descriptionId}
        data-active={active ? "" : undefined} style:left="{crop.x * 100}%" style:top="{crop.y * 100}%" style:width="{crop.width * 100}%" style:height="{crop.height * 100}%">
        {#each EDGES as edge (edge)}<span class="image-cropper-edge" data-crop-handle={edge} aria-hidden="true"></span>{/each}
        {#each CORNERS as corner (corner)}
          <span class="image-cropper-handle" data-crop-handle={corner} tabindex="0" role="button" aria-label={words.handle(corner)} aria-describedby={descriptionId}></span>
        {/each}
        <span class="image-cropper-grid" aria-hidden="true"></span>
      </div>
    {/if}
  </div>
  <p id={descriptionId} hidden>{crop ? words.value(crop) : ""}</p>
  <span class="sr-only" aria-live="polite">{spoken}</span>
</div>

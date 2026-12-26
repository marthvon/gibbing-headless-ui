"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CORNERS, CropDrag, EDGES, cropRatio, defaultCropMessages, fitCrop, initialCrop, sameCrop, type CropArea, type CropMessages } from "./_internal/crop";
import { ImageCropperPreset } from "./presets.client";
import { ify } from "./utils";

export type { CropArea, CropCorner, CropMessages, CropOutput } from "./_internal/crop";

export type ImageCropperProps = {
  src: string;
  alt: string;
  crop: CropArea | undefined;
  aspect?: number;
  minSize?: number;
  preset?: ImageCropperPreset;
  className?: string;
  messages?: Partial<CropMessages>;
  onChange: (crop: CropArea) => void;
};

export default function ImageCropper({
  src, alt, crop, aspect, minSize = 0.05, preset = ImageCropperPreset.RECT, className, messages, onChange
}: ImageCropperProps) {
  const descriptionId = "--tw-image-cropper-" + useId();
  const stage = useRef<HTMLDivElement>(null);
  const [natural, setNatural] = useState({ src: "", width: 0, height: 0 });
  const [active, setActive] = useState(false);
  const [spoken, setSpoken] = useState("");
  const words = { ...defaultCropMessages(), ...messages } as CropMessages;
  const shown = natural.src === src && natural.width > 0;
  const ratio = shown ? cropRatio(aspect, natural) : undefined;
  const latest = useRef({ crop, ratio, minSize, natural, words, onChange });
  latest.current = { crop, ratio, minSize, natural, words, onChange };
  const drag = useRef<CropDrag>();
  drag.current ??= new CropDrag(
    () => stage.current,
    () => latest.current.crop,
    () => ({ ratio: latest.current.ratio, min: latest.current.minSize, shape: latest.current.natural.width / latest.current.natural.height || 1 }),
    change,
    setActive
  );

  function change(next: CropArea, keyboard: boolean) {
    if (keyboard) setSpoken(latest.current.words.value(next));
    if (!sameCrop(latest.current.crop, next)) latest.current.onChange(next);
  }

  useEffect(() => {
    if (crop && ratio) change(fitCrop(crop, ratio), false);
  }, [ratio]);

  useEffect(() => {
    if (!crop && shown) change(initialCrop(ratio), false);
  }, [crop, shown, ratio]);

  return (
    <div className={ify("image-cropper", preset, className)}>
      <div ref={stage} className="image-cropper-stage" onPointerDown={(event) => drag.current!.down(event.nativeEvent)}
        onPointerMove={(event) => drag.current!.move(event.nativeEvent)} onPointerUp={(event) => drag.current!.up(event.nativeEvent)}
        onPointerCancel={(event) => drag.current!.up(event.nativeEvent)} onKeyDown={(event) => drag.current!.key(event.nativeEvent)}>
        <img className="image-cropper-image" src={src} alt={alt} draggable={false}
          onLoad={(event) => setNatural({ src, width: event.currentTarget.naturalWidth, height: event.currentTarget.naturalHeight })} />
        {crop && shown ? (
          <div className="image-cropper-box" data-crop-box="" tabIndex={0} role="group" aria-label={words.box} aria-describedby={descriptionId}
            data-active={active ? "" : undefined}
            style={{ left: `${crop.x * 100}%`, top: `${crop.y * 100}%`, width: `${crop.width * 100}%`, height: `${crop.height * 100}%` }}>
            {EDGES.map((edge) => <span key={edge} className="image-cropper-edge" data-crop-handle={edge} aria-hidden="true" />)}
            {CORNERS.map((corner) => (
              <span key={corner} className="image-cropper-handle" data-crop-handle={corner} tabIndex={0} role="button"
                aria-label={words.handle(corner)} aria-describedby={descriptionId} />
            ))}
            <span className="image-cropper-grid" aria-hidden="true" />
          </div>
        ) : null}
      </div>
      <p id={descriptionId} hidden>{crop ? words.value(crop) : ""}</p>
      <span className="sr-only" aria-live="polite">{spoken}</span>
    </div>
  );
}

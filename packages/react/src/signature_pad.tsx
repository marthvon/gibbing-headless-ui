"use client";

import type { CSSProperties, ReactNode } from "react";
import { useRef, useState } from "react";
import { SignatureDrawing, signaturePath, type SignatureStroke } from "./_internal/signature";
import { ify, type Content } from "./utils";

export type { SignatureImage, SignaturePoint, SignatureStroke } from "./_internal/signature";
export type SignatureControls = { undo: () => void; clear: () => void; empty: boolean };

export type SignaturePadProps = {
  label: string;
  strokes: readonly SignatureStroke[];
  width?: number;
  height?: number;
  penWidth?: number;
  readOnly?: boolean;
  className?: string;
  placeholder?: Content;
  controls?: (controls: SignatureControls) => ReactNode;
  onChange?: (strokes: SignatureStroke[]) => void;
};

export default function SignaturePad({
  label, strokes, width = 600, height = 200, penWidth = 2.5, readOnly = false, className, placeholder, controls, onChange
}: SignaturePadProps) {
  const surface = useRef<SVGSVGElement>(null);
  const live = useRef<SVGPathElement>(null);
  const [drawing, setDrawing] = useState(false);
  const latest = useRef({ strokes, width, height, onChange });
  latest.current = { strokes, width, height, onChange };
  const pen = useRef<SignatureDrawing>();
  pen.current ??= new SignatureDrawing(
    () => surface.current,
    () => live.current,
    () => [latest.current.width, latest.current.height],
    (stroke) => latest.current.onChange?.([...latest.current.strokes, stroke]),
    setDrawing
  );
  const tools: SignatureControls = {
    undo: () => {
      if (strokes.length) onChange?.(strokes.slice(0, -1));
    },
    clear: () => {
      if (strokes.length) onChange?.([]);
    },
    empty: !strokes.length,
  };

  return (
    <div className={ify("signature-pad", className)}>
      <div className="signature-pad-frame">
        <svg ref={surface} className="signature-pad-surface" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}
          style={{ aspectRatio: `${width} / ${height}` } as CSSProperties} data-readonly={readOnly ? "" : undefined}
          onPointerDown={(event) => readOnly || pen.current!.down(event.nativeEvent)} onPointerMove={(event) => pen.current!.move(event.nativeEvent)}
          onPointerUp={(event) => pen.current!.up(event.nativeEvent)} onPointerCancel={(event) => pen.current!.up(event.nativeEvent)}>
          <g fill="none" stroke="currentColor" strokeWidth={penWidth} strokeLinecap="round" strokeLinejoin="round">
            {strokes.map((stroke, index) => <path key={index} d={signaturePath(stroke)} />)}
            <path ref={live} d="" />
          </g>
        </svg>
        {placeholder && !strokes.length && !drawing
          ? <span className="signature-pad-placeholder">{typeof placeholder === "function" ? placeholder() : placeholder}</span>
          : null}
      </div>
      {controls?.(tools)}
    </div>
  );
}

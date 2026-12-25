"use client";

import { useId, useRef, useState } from "react";
import type { Diagram } from "@/data/case-studies/types";
import { DiagramSvg } from "./DiagramSvg";

const ZOOM = [100, 150, 200, 250];

export function DiagramFigure({ diagram }: { diagram: Diagram }) {
  const id = useId().replace(/:/g, "");
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(0);
  const [selected, setSelected] = useState(diagram.nodes.find((n) => n.key)?.id ?? diagram.nodes[0].id);
  const name = (nodeId: string) => diagram.nodes.find((n) => n.id === nodeId)!.label;
  const node = diagram.nodes.find((n) => n.id === selected)!;

  const detail = (
    <p className="min-h-[3.2em] max-w-prose" aria-live="polite">
      <strong className="font-semibold">{node.label}.</strong> {node.detail}
    </p>
  );

  return (
    <figure className="my-8">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-xl">{diagram.title}</h3>
        <button type="button" className="btn-quiet no-print" onClick={() => dialog.current?.showModal()}>
          Enlarge diagram
        </button>
      </div>
      <div className="overflow-x-auto rounded-xl border border-line bg-ink-deep p-3 sm:p-5" tabIndex={0} role="region" aria-label={`${diagram.title}, scrollable`}>
        <div className="min-w-[720px]">
          <DiagramSvg diagram={diagram} id={id} selected={selected} onSelect={setSelected} />
        </div>
      </div>
      <div className="mt-4">{detail}</div>
      <figcaption className="mt-2 max-w-prose text-base text-muted">
        {diagram.caption} Select a box to read about it.
      </figcaption>
      <details className="mt-3 max-w-prose text-base">
        <summary className="cursor-pointer text-muted hover:text-cream">Read this diagram as text</summary>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {diagram.nodes.map((n) => (
            <li key={n.id}>
              <strong className="font-semibold">{n.label}.</strong> {n.detail}
            </li>
          ))}
        </ul>
        <p className="mt-3">
          Connections: {diagram.edges.map((e) => `${name(e.from)} to ${name(e.to)}`).join("; ")}.
        </p>
      </details>

      <dialog ref={dialog} aria-label={diagram.title} className="m-0 h-dvh max-h-none w-screen max-w-none bg-ground text-cream backdrop:bg-black/80">
        <div className="flex h-full flex-col">
          <div className="flex flex-wrap items-center gap-2 border-b border-line p-3">
            <p className="mr-auto font-semibold">{diagram.title}</p>
            <button type="button" className="btn-quiet" onClick={() => setZoom((z) => Math.max(0, z - 1))} disabled={zoom === 0}>
              Zoom out
            </button>
            <span className="w-14 text-center tabular-nums" aria-live="polite">{ZOOM[zoom]}%</span>
            <button type="button" className="btn-quiet" onClick={() => setZoom((z) => Math.min(ZOOM.length - 1, z + 1))} disabled={zoom === ZOOM.length - 1}>
              Zoom in
            </button>
            <button type="button" className="btn-primary" onClick={() => dialog.current?.close()}>
              Close
            </button>
          </div>
          <div className="flex-1 overflow-auto p-4" tabIndex={0} role="region" aria-label="Enlarged diagram, scrollable">
            <div style={{ width: `${ZOOM[zoom]}%`, minWidth: 720 }}>
              <DiagramSvg diagram={diagram} id={`${id}-large`} selected={selected} onSelect={setSelected} />
            </div>
          </div>
          <div className="border-t border-line p-4">{detail}</div>
        </div>
      </dialog>
    </figure>
  );
}

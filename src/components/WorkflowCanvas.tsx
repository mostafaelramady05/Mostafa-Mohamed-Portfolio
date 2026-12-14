import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { TransformComponent, TransformWrapper, type ReactZoomPanPinchContentRef } from "react-zoom-pan-pinch";
import { Braces, Database, Download, Repeat2, Maximize, Minus, Plus, Split } from "lucide-react";
import { edges, nodes, type ReportNode } from "@/data/reportNodes";
import { branches } from "@/data/workflowGraph";

function DriveIcon() {
  return (
    <svg viewBox="0 0 32 28" aria-hidden="true">
      <path fill="#26b17d" d="M11 1h10L6 27 1 18z" />
      <path fill="#4d9fff" d="M11 18h20l-5 9H6z" />
      <path fill="#ffcc4b" d="M11 1h10l10 17H21z" />
    </svg>
  );
}

const icons = { trigger: DriveIcon, download: Download, switch: Split, code: Braces, loop: Repeat2, sql: Database };

export function NodeIcon({ kind }: Pick<ReportNode, "kind">) {
  const Icon = icons[kind];
  return <span aria-hidden="true" className={"flow-icon " + kind}><Icon /></span>;
}

function layout(compact: boolean) {
  // Keep each parser, batch loop and SQL insert on the same row at both sizes.
  const width = compact ? 456 : 1360;
  const height = compact ? 738 : 678;
  const boxes = new Map(nodes.map(node => {
    const lane = node.branch ? branches.indexOf(node.branch) : -1;
    const columns = compact
      ? { trigger: [16, 122], download: [166, 124], switch: [322, 118], code: [32, 136], loop: [194, 107], sql: [328, 112] }
      : { trigger: [16, 165], download: [218, 164], switch: [420, 127], code: [648, 205], loop: [897, 176], sql: [1116, 228] };
    const [x, w] = columns[node.kind];
    const h = compact ? 70 : node.kind === "switch" ? 138 : 66;
    const y = lane < 0 ? (compact ? 14 : (height - h) / 2) : compact ? 118 + lane * 103 : 15 + lane * 110;
    return [node, { x, y, w, h, lane }];
  }));

  const paths = edges.map(({ source, target }) => {
    const from = boxes.get(source)!;
    const to = boxes.get(target)!;
    const x = from.x + from.w;
    const y = from.y + from.h / 2;
    const end = to.y + to.h / 2;
    let path = `M ${x} ${y} H ${to.x - 4}`;
    if (source.kind === "switch") {
      const portY = from.y + (to.lane + 1) * from.h / 7;
      path = compact
        ? `M ${from.x + from.w / 2} ${from.y + from.h} v 8 q 0 8 -8 8 H 22 q -8 0 -8 8 V ${end - 8} q 0 8 8 8 H ${to.x - 3}`
        : `M ${x} ${portY} C ${x + 48} ${portY} ${to.x - 56} ${end} ${to.x - 4} ${end}`;
    }
    if (source.kind === "sql") {
      const left = to.x + to.w / 2;
      const right = from.x + from.w / 2;
      path = `M ${right} ${from.y + from.h} v 8 q 0 8 -8 8 H ${left + 8} q -8 0 -8 -8 V ${to.y + to.h + 3}`;
    }
    return { path, source, target };
  });
  return { width, height, boxes, paths };
}

const wide = layout(false);
const narrow = layout(true);

export default function WorkflowCanvas({ selected, onSelect }: {
  selected: ReportNode | null;
  onSelect: (node: ReportNode) => void;
}) {
  const area = useRef<HTMLDivElement>(null);
  const pan = useRef<ReactZoomPanPinchContentRef>(null);
  const zoom = useRef<HTMLSpanElement>(null);
  const [compact, setCompact] = useState(false);
  const { width, height, boxes, paths } = compact ? narrow : wide;

  const fit = useCallback(() => {
    const el = area.current;
    if (!el) return;
    const scale = Math.min(el.clientWidth / width, el.clientHeight / height, 1.35);
    pan.current?.setTransform((el.clientWidth - width * scale) / 2, (el.clientHeight - height * scale) / 2, scale, 0);
  }, [width, height]);

  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width: w, height: h } = entry.contentRect;
      setCompact(w < h * 1.12);
      fit();
    });
    observer.observe(area.current!);
    return () => observer.disconnect();
  }, [fit]);

  return (
    <div className="flow-canvas">
      <div ref={area} className="flow-area">
        <TransformWrapper ref={pan} maxScale={3} minScale={0.18} limitToBounds={false}
          doubleClick={{ disabled: true }} panning={{ velocityDisabled: true }}
          onTransform={(_, state) => {
            if (zoom.current) zoom.current.textContent = Math.round(state.scale * 100) + "%";
          }}>
          <TransformComponent wrapperStyle={{ width: "100%", height: "100%" }}>
            <div className={compact ? "flow-board compact" : "flow-board"} style={{ width, height }}>
              <svg width={width} height={height} aria-hidden="true" className="flow-wires">
                <defs>
                  {["normal", "active"].map(tone => (
                    <marker key={tone} id={tone} markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
                      <path d="M0 0 L5 3 L0 6Z" className={tone} />
                    </marker>
                  ))}
                </defs>
                {paths.map(({ source, target, path }) => {
                  const active = selected && (!target.branch || !selected.branch || selected.branch === target.branch);
                  return <path key={source.name + target.name} d={path} data-return={source.kind === "sql"}
                    className={active ? "active" : "normal"} markerEnd={active ? "url(#active)" : "url(#normal)"} />;
                })}
              </svg>
              {nodes.map(node => {
                const { x, y, w, h } = boxes.get(node)!;
                return (
                  <button type="button" key={node.name} className="flow-node"
                    style={{ left: x, top: y, width: w, height: h }}
                    aria-label={node.name} title={node.name} aria-pressed={node === selected}
                    data-route={!!selected?.branch && selected.branch === node.branch}
                    onClick={() => onSelect(node)}>
                    <NodeIcon kind={node.kind} />
                    <span>
                      <strong>{compact && node.kind === "loop" ? "Batch " + node.branch?.batch : node.title}</strong>
                      {!compact && <small>{node.subtitle}</small>}
                    </span>
                  </button>
                );
              })}
            </div>
          </TransformComponent>
        </TransformWrapper>
      </div>
      <div className="flow-toolbar">
        <span className="flow-tip">Select a node for details. Drag to pan.</span>
        <div role="group" aria-label="Zoom controls">
          <button type="button" aria-label="Zoom out" onClick={() => pan.current?.zoomOut(.25, 0)}><Minus /></button>
          <span ref={zoom}>100%</span>
          <button type="button" aria-label="Zoom in" onClick={() => pan.current?.zoomIn(.25, 0)}><Plus /></button>
          <button type="button" aria-label="Fit workflow" onClick={fit}><Maximize /> Fit</button>
        </div>
      </div>
    </div>
  );
}

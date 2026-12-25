import type { Diagram, DiagramNode } from "@/data/case-studies/types";

const COLOR = { ground: "#12100E", raised: "#1B1815", line: "#5B5047", cream: "#F1E9DE", muted: "#B8ADA0", accent: "#FF8A3D" };

function anchor(n: DiagramNode, spec: string) {
  const side = spec[0];
  const shift = Number(spec.slice(1) || 0);
  if (side === "l") return { x: n.x, y: n.y + n.h / 2 + shift, horizontal: true };
  if (side === "r") return { x: n.x + n.w, y: n.y + n.h / 2 + shift, horizontal: true };
  if (side === "t") return { x: n.x + n.w / 2 + shift, y: n.y, horizontal: false };
  return { x: n.x + n.w / 2 + shift, y: n.y + n.h, horizontal: false };
}

function route(a: ReturnType<typeof anchor>, b: ReturnType<typeof anchor>, sameSide: boolean) {
  if (sameSide) {
    const y = Math.max(a.y, b.y) + 22;
    return { d: `M${a.x} ${a.y} V${y} H${b.x} V${b.y}`, lx: (a.x + b.x) / 2, ly: y };
  }
  if (a.horizontal && b.horizontal) {
    const mid = (a.x + b.x) / 2;
    return { d: `M${a.x} ${a.y} H${mid} V${b.y} H${b.x}`, lx: mid, ly: (a.y + b.y) / 2 };
  }
  if (!a.horizontal && !b.horizontal) {
    const mid = (a.y + b.y) / 2;
    return { d: `M${a.x} ${a.y} V${mid} H${b.x} V${b.y}`, lx: (a.x + b.x) / 2, ly: mid };
  }
  if (a.horizontal) return { d: `M${a.x} ${a.y} H${b.x} V${b.y}`, lx: (a.x + b.x) / 2, ly: a.y };
  return { d: `M${a.x} ${a.y} V${b.y} H${b.x}`, lx: a.x, ly: (a.y + b.y) / 2 };
}

interface Props {
  diagram: Diagram;
  id: string;
  /** Large short labels only, for project cards. */
  mini?: boolean;
  selected?: string;
  onSelect?: (id: string) => void;
}

export function DiagramSvg({ diagram, id, mini = false, selected, onSelect }: Props) {
  const nodes = new Map(diagram.nodes.map((n) => [n.id, n]));
  return (
    <svg
      viewBox={`0 0 ${diagram.width} ${diagram.height}`}
      className="block h-auto w-full"
      {...(mini ? { "aria-hidden": true } : { role: "group", "aria-label": diagram.title })}
    >
      <defs>
        <marker id={`${id}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M0 1 L9 5 L0 9 z" fill={COLOR.muted} />
        </marker>
      </defs>

      {diagram.boundaries.map((b) => (
        <g key={b.label}>
          <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="10" fill="none" stroke={COLOR.accent} strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="7 6" />
          {!mini && (
            <text x={b.x + 14} y={b.y + 24} fontSize="15" fill={COLOR.accent}>
              {b.label}
            </text>
          )}
        </g>
      ))}

      {diagram.edges.map((e, i) => {
        const from = nodes.get(e.from)!;
        const to = nodes.get(e.to)!;
        const r = route(anchor(from, e.out), anchor(to, e.in), e.out[0] === e.in[0]);
        const active = selected === e.from || selected === e.to;
        const w = (e.label?.length ?? 0) * 7.6 + 14;
        return (
          <g key={i}>
            <path d={r.d} fill="none" stroke={active ? COLOR.cream : COLOR.muted} strokeWidth={mini ? 3 : active ? 2.5 : 1.75} strokeOpacity={mini ? 0.7 : 1} markerEnd={`url(#${id}-arrow)`} />
            {e.label && !mini && (
              <>
                <rect x={r.lx - w / 2} y={r.ly - 12} width={w} height="24" rx="4" fill={COLOR.ground} />
                <text x={r.lx} y={r.ly + 5} fontSize="14" textAnchor="middle" fill={COLOR.muted}>
                  {e.label}
                </text>
              </>
            )}
          </g>
        );
      })}

      {diagram.nodes.map((n) => {
        const on = selected === n.id;
        const label = mini ? n.short ?? n.label : n.label;
        const interactive = onSelect
          ? {
              role: "button",
              tabIndex: 0,
              "aria-pressed": on,
              "aria-label": n.sub ? `${n.label} ${n.sub}` : n.label,
              onClick: () => onSelect(n.id),
              onKeyDown: (ev: React.KeyboardEvent) => {
                if (ev.key === "Enter" || ev.key === " ") {
                  ev.preventDefault();
                  onSelect(n.id);
                }
              },
              className: "cursor-pointer",
            }
          : {};
        return (
          <g key={n.id} {...interactive}>
            <rect
              x={n.x}
              y={n.y}
              width={n.w}
              height={n.h}
              rx="8"
              fill={n.key ? COLOR.accent : on ? "#2A2420" : COLOR.raised}
              stroke={on ? COLOR.cream : n.key ? COLOR.accent : COLOR.line}
              strokeWidth={on ? 3 : 1.5}
            />
            <text
              x={n.x + n.w / 2}
              y={n.y + n.h / 2 + (mini ? 9 : n.sub ? -3 : 6)}
              textAnchor="middle"
              fontSize={mini ? 26 : 17}
              fontWeight="650"
              fill={n.key ? COLOR.ground : COLOR.cream}
              style={mini ? { fontStretch: "75%" } : undefined}
            >
              {label}
            </text>
            {n.sub && !mini && (
              <text x={n.x + n.w / 2} y={n.y + n.h / 2 + 18} textAnchor="middle" fontSize="13.5" fill={n.key ? COLOR.ground : COLOR.muted} style={{ fontStretch: "88%" }}>
                {n.sub}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

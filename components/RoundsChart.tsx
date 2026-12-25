/** Validation macro-F1 per federated round, from the saved run A_iid_s42_R20_E1. */
export function RoundsChart({ values }: { values: number[] }) {
  const W = 760, H = 300, L = 56, R = 24, T = 20, B = 44;
  const min = 0.85, max = 1;
  const x = (i: number) => L + (i / (values.length - 1)) * (W - L - R);
  const y = (v: number) => T + (1 - (v - min) / (max - min)) * (H - T - B);
  const last = values.length - 1;
  return (
    <figure className="my-8 max-w-3xl">
      <h3 className="mb-3 text-xl">Score after each training round</h3>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`Validation macro-F1 stays between ${values[0]} and ${values[11]} for twelve rounds, then climbs to ${values[last]} at round 20.`}>
        {[0.85, 0.9, 0.95, 1].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="#38312B" />
            <text x={L - 10} y={y(v) + 5} textAnchor="end" fontSize="15" fill="#B8ADA0">{v.toFixed(2)}</text>
          </g>
        ))}
        {[1, 5, 10, 15, 20].map((r) => (
          <text key={r} x={x(r - 1)} y={H - 16} textAnchor="middle" fontSize="15" fill="#B8ADA0">{r === 1 ? "Round 1" : r}</text>
        ))}
        <polyline fill="none" stroke="#FF8A3D" strokeWidth="3" strokeLinejoin="round" points={values.map((v, i) => `${x(i)},${y(v)}`).join(" ")} />
        <circle cx={x(last)} cy={y(values[last])} r="5" fill="#FF8A3D" />
        <text x={x(last)} y={y(values[last]) + 28} textAnchor="end" fontSize="17" fontWeight="650" fill="#F1E9DE">{values[last]}</text>
        <text x={x(5)} y={y(0.905)} textAnchor="middle" fontSize="15" fill="#F1E9DE">Two Mirai attacks still confused</text>
      </svg>
      <figcaption className="mt-2 text-base text-muted">
        Validation macro-F1 across 10 clients with evenly split data. The vertical axis starts at 0.85.
      </figcaption>
    </figure>
  );
}

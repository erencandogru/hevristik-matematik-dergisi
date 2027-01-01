/** Logodaki kafes (kafes köprü) ve kemer motifinden türetilmiş, süs amaçlı geometrik desen. */
export function TrussMotif({ className = '' }: { className?: string }) {
  const cells = Array.from({ length: 6 });
  return (
    <svg aria-hidden="true" viewBox="0 0 600 220" className={className} fill="none" strokeWidth="1.5">
      <g style={{ stroke: 'rgb(var(--green-500))', strokeOpacity: 0.7 }}>
        <line x1="20" y1="30" x2="580" y2="30" />
        <line x1="20" y1="190" x2="580" y2="190" />
        {cells.map((_, i) => {
          const x = 20 + i * 93.3;
          return (
            <g key={i}>
              <polyline points={`${x},190 ${x + 46.6},30 ${x + 93.3},190`} />
              <polyline points={`${x},30 ${x + 46.6},190 ${x + 93.3},30`} />
            </g>
          );
        })}
      </g>
      <path d="M60 190 A240 160 0 0 1 540 190" style={{ stroke: 'rgb(var(--gold-400))', strokeOpacity: 0.6 }} />
    </svg>
  );
}

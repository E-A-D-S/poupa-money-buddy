/** Padrão guilhoché — marca-d'água decorativa inspirada na cédula do Real. */
export function Guilloche({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 400 160"
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      <g fill="none" stroke="currentColor" strokeWidth="0.6">
        {Array.from({ length: 22 }).map((_, i) => {
          const r = 14 + i * 4;
          return (
            <ellipse
              key={i}
              cx={200}
              cy={80}
              rx={r * 1.9}
              ry={r}
              transform={`rotate(${i * 8} 200 80)`}
            />
          );
        })}
      </g>
    </svg>
  );
}

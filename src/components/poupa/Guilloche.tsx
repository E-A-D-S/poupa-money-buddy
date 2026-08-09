/**
 * Padrão guilhoché — a roseta gravada nas cédulas do Real.
 * Duas camadas: elipses giradas (a roseta) e círculos concêntricos (o fundo de segurança).
 */
export function Guilloche({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 400 160"
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Roseta: elipses giradas em torno do centro. */}
      <g fill="none" stroke="currentColor" strokeWidth="0.5">
        {Array.from({ length: 36 }).map((_, i) => (
          <ellipse
            key={`r-${i}`}
            cx={200}
            cy={80}
            rx={126}
            ry={30 + (i % 6) * 7}
            transform={`rotate(${i * 10} 200 80)`}
          />
        ))}
      </g>

      {/* Anéis concêntricos, como o fundo de segurança impresso. */}
      <g fill="none" stroke="currentColor" strokeWidth="0.4" opacity="0.75">
        {Array.from({ length: 14 }).map((_, i) => (
          <circle key={`c-${i}`} cx={200} cy={80} r={12 + i * 9} />
        ))}
      </g>

      {/* Ondas horizontais finas, que dão a textura de papel-moeda. */}
      <g fill="none" stroke="currentColor" strokeWidth="0.35" opacity="0.6">
        {Array.from({ length: 9 }).map((_, i) => {
          const y = 12 + i * 18;
          return (
            <path
              key={`w-${i}`}
              d={`M0 ${y} C 66 ${y - 10}, 133 ${y + 10}, 200 ${y} S 334 ${y - 10}, 400 ${y}`}
            />
          );
        })}
      </g>
    </svg>
  );
}

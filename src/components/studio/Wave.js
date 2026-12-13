// Two families of contour lines form the folded ribbon behind the glass controls.
export function Wave() {
  return (
    <svg viewBox="0 0 1100 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="studio-spectrum" x1="0" x2="1" y1="0" y2="0">
          <stop stopColor="#b66aff" stopOpacity="0" />
          <stop offset=".29" stopColor="#bc68ff" stopOpacity=".42" />
          <stop offset=".52" stopColor="#9182ff" />
          <stop offset=".69" stopColor="#93f6ff" />
          <stop offset=".84" stopColor="#a885ff" />
          <stop offset="1" stopColor="#fc8eda" />
        </linearGradient>
      </defs>
      {Array.from({ length: 94 }, (_, i) => {
        const s = i / 93;
        const crest = (142 + Math.sin(s * 3.6) * 90).toFixed(2);
        return (
          <path
            key={i}
            d={`M60 ${165 + s * 130} C390 ${350 - s * 240} 480 ${56 + s * 278} 697 ${crest} S905 ${-84 + s * 310} 1190 ${84 + s * 45}`}
            fill="none"
            stroke="url(#studio-spectrum)"
            strokeWidth={i % 14 === 0 ? 1.35 : 0.8}
            opacity={0.32 + 0.34 * s}
          />
        );
      })}
      {Array.from({ length: 56 }, (_, i) => {
        const s = i / 55;
        return (
          <path
            key={i}
            d={`M242 335 C575 ${120 + s * 80} 539 ${320 - s * 235} 741 ${93 + s * 120} S994 ${8 + s * 215} 1150 ${-50 + s * 145}`}
            fill="none"
            stroke="url(#studio-spectrum)"
            strokeWidth=".7"
            opacity=".43"
          />
        );
      })}
    </svg>
  );
}

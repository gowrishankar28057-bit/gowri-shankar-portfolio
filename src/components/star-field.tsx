import type { CSSProperties } from "react";

// Fixed positions keep the server and browser renders identical.
const stars = [
  [7, 27, 3, 4.6], [16, 79, 2, 5.1], [25, 17, 4, 3.7], [41, 23, 2, 4.1],
  [51, 75, 3, 5.6], [64, 12, 2, 4.8], [72, 85, 4, 5.3], [83, 19, 3, 4.5],
  [92, 69, 2, 3.8], [96, 38, 3, 4.3], [35, 87, 2, 5.4], [58, 39, 2, 4.6],
];

export function StarField() {
  return (
    <div className="star-layer" aria-hidden="true">
      {stars.map(([x, y, size, period], i) => (
        <i
          key={x}
          style={{
            left: `${x}%`, top: `${y}%`, width: size,
            "--period": `${period}s`, "--phase": `${-i * 0.79}s`,
          } as CSSProperties}
        />
      ))}
    </div>
  );
}

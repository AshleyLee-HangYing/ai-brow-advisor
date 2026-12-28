import { useState } from "react";
import "./studio.css";
const options = [
  [
    "Straight",
    "A flatter line with a subtle lift.",
    16,
    44,
    (t) => 5 * Math.sin(Math.PI * t),
  ],
  [
    "Soft arch",
    "A gentle rise with a tapered tail.",
    33,
    14,
    (t) => 15 * Math.sin(Math.PI * t ** 1.35),
  ],
  [
    "High arch",
    "A pronounced peak at the outer third.",
    67,
    14,
    (t) => 26 * Math.min(t / 0.66, (1 - t) / 0.34),
  ],
  [
    "Rounded",
    "A smooth curve without a sharp peak.",
    84,
    44,
    (t) => 19 * 4 * t * (1 - t),
  ],
];
// Draw individual strands in a shared 100-unit coordinate system.
function Brow({ index }) {
  const lift = options[index][4];
  return (
    <g strokeLinecap="round" fill="none">
      {Array.from({ length: 230 }, (_, i) => {
        const t = i / 230,
          f = (i * 0.618) % 1;
        const end = Math.min(1, t + 0.025 + 0.19 * t + 0.045 * f);
        const y = 38 - lift(t) + (f - 0.4) * 14 * (1 - t * t);
        const tip = 38 - lift(end) - (3 + 6 * f) * (1 - end ** 3);
        return (
          <path
            key={i}
            stroke={i % 3 ? "#442719" : "#845033"}
            opacity={0.45 + 0.45 * f}
            strokeWidth={0.55 + f * 0.55}
            d={`M${100 * t} ${y} Q${100 * t + 2} ${tip} ${100 * end} ${tip}`}
          />
        );
      })}
    </g>
  );
}
export default function BrowStudio() {
  const [selected, setSelected] = useState(1);
  const [hover, setHover] = useState(null);
  const active = hover;
  const current = selected;
  function preview(index) {
    setSelected(index);
    setHover(index);
  }
  return (
    <div className="studio">
      <div className="stage">
        <svg
          className="model"
          viewBox="0 0 1536 1024"
          role="img"
          aria-label={options[selected][0] + " preview"}
        >
          <image href="/brows.png" width="1536" height="1024" opacity=".8" />
          {[1, -1].map((side) => (
            <g
              key={side}
              transform={`translate(${768 + side * 28} 195) scale(${side * 1.06} 1)`}
            >
              <Brow index={selected} />
            </g>
          ))}
        </svg>
        {options.map(([name, tip, x, y], i) => (
          <button
            type="button"
            key={name}
            aria-pressed={selected === i}
            aria-description={tip}
            className={
              "swatch " + (active === i ? "over" : active !== null ? "dim" : "")
            }
            style={{
              left: x + "%",
              top: y + "%",
              animationDelay: -i * 0.8 + "s",
            }}
            onMouseEnter={() => preview(i)}
            onMouseLeave={() => setHover(null)}
            onFocus={() => preview(i)}
            onBlur={() => setHover(null)}
            onClick={() => setSelected(i)}
          >
            <svg viewBox="-7 0 114 53" aria-hidden="true">
              <Brow index={i} />
            </svg>
            <span>{name}</span>
          </button>
        ))}
      </div>
      <div className="hint" aria-live="polite">
        <b>{options[current][0]}</b> · {options[current][1]}
      </div>
      <small>Hover over or tap a brow to preview it.</small>
    </div>
  );
}

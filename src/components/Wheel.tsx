import { useEffect, useRef, useState } from "react";
import type { Wheel as WheelType } from "../data/wheels";

type Props = {
  wheel: WheelType;
  spinTarget: number | null;       // animation target — set immediately on spin
  revealedIndex: number | null;    // result to display (only after spin lands)
  isSpinning: boolean;
  locked: boolean;
  onSpin: () => void;
  onToggleLock: () => void;
};

const LARGE_PX = 200;
const SMALL_PX = 140;

export function Wheel({
  wheel,
  spinTarget,
  revealedIndex,
  isSpinning,
  locked,
  onSpin,
  onToggleLock,
}: Props) {
  const size = wheel.size === "large" ? LARGE_PX : SMALL_PX;
  const fontSize = wheel.size === "large" ? 7 : 5.5;
  const center = size / 2;
  const radius = center - 4;

  const [rotation, setRotation] = useState(0);
  const lastTargetRef = useRef<number | null>(null);
  const cumulativeRef = useRef(0);
  const transitionDurRef = useRef(2.6);

  useEffect(() => {
    if (spinTarget === null) return;
    if (spinTarget === lastTargetRef.current && !isSpinning) return;

    const segmentDeg = 360 / wheel.entries.length;
    const targetDeg = -spinTarget * segmentDeg;
    const extraSpins = 4 + Math.floor(Math.random() * 3);
    const newCumulative =
      cumulativeRef.current +
      360 * extraSpins +
      (targetDeg - (cumulativeRef.current % 360));
    cumulativeRef.current = newCumulative;
    transitionDurRef.current = 2.4 + Math.random() * 0.6;
    setRotation(newCumulative);
    lastTargetRef.current = spinTarget;
  }, [spinTarget, isSpinning, wheel.entries.length]);

  const segmentDeg = 360 / wheel.entries.length;

  return (
    <div className={`wheel-wrap wheel-${wheel.size}`}>
      <div className="wheel-label">
        <div className="wheel-name">{wheel.name}</div>
        <div className="wheel-subtitle">{wheel.subtitle}</div>
      </div>
      <div className="wheel-stage" style={{ width: size, height: size }}>
        <svg
          className={`wheel-svg ${isSpinning ? "spinning" : ""} ${locked ? "locked" : ""}`}
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: isSpinning
              ? `transform ${transitionDurRef.current}s cubic-bezier(0.17, 0.67, 0.21, 1)`
              : "none",
          }}
          onClick={() => !locked && !isSpinning && onSpin()}
        >
          <defs>
            <radialGradient id={`grad-${wheel.id}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--disc-grad-0)" />
              <stop offset="70%" stopColor="var(--disc-grad-1)" />
              <stop offset="100%" stopColor="var(--disc-grad-2)" />
            </radialGradient>
            <filter id={`tex-${wheel.id}`}>
              <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" />
              <feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.25  0 0 0 0 0.15  0 0 0 0.15 0" />
              <feComposite in2="SourceGraphic" operator="in" />
              <feComposite in="SourceGraphic" operator="over" />
            </filter>
          </defs>
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill={`url(#grad-${wheel.id})`}
            stroke="var(--disc-stroke)"
            strokeWidth="1.5"
          />
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="transparent"
            filter={`url(#tex-${wheel.id})`}
            opacity="0.5"
          />
          {wheel.entries.map((entry, i) => {
            const angle = i * segmentDeg;
            const textRadius = radius - 6;
            return (
              <g key={i} transform={`rotate(${angle} ${center} ${center})`}>
                <line
                  x1={center}
                  y1={center - radius}
                  x2={center}
                  y2={center - radius + 5}
                  stroke="var(--disc-stroke)"
                  strokeWidth="0.5"
                />
                <text
                  x={center}
                  y={center - textRadius + 8}
                  fontSize={fontSize}
                  fontFamily="var(--body-font)"
                  fill="var(--disc-text)"
                  textAnchor="middle"
                  className="entry-text"
                >
                  <tspan x={center} dy="0">
                    {truncate(entry, wheel.size === "large" ? 30 : 20)}
                  </tspan>
                </text>
              </g>
            );
          })}
          <circle cx={center} cy={center} r={wheel.size === "large" ? 9 : 6} fill="var(--accent)" stroke="var(--accent-dark)" strokeWidth="1" />
          <circle cx={center - 2} cy={center - 2} r={wheel.size === "large" ? 2.5 : 1.8} fill="var(--accent-light)" opacity="0.7" />
        </svg>
        <div className="wheel-arrow">
          <svg width={16} height={20} viewBox="0 0 16 20">
            <polygon
              points="8,20 1,7 5,7 5,0 11,0 11,7 15,7"
              fill="var(--accent)"
              stroke="var(--accent-dark)"
              strokeWidth="0.5"
            />
            <polygon points="8,20 3,10 13,10" fill="var(--accent-light)" />
          </svg>
        </div>
        <button
          className={`wheel-lock ${locked ? "is-locked" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleLock();
          }}
          title={locked ? "Unlock this wheel" : "Lock this wheel"}
        >
          {locked ? "●" : "○"}
        </button>
      </div>
      {revealedIndex !== null && !isSpinning && (
        <div className="wheel-result">{wheel.entries[revealedIndex]}</div>
      )}
      {isSpinning && <div className="wheel-result spinning-text">…spinning…</div>}
    </div>
  );
}

function truncate(s: string, n: number): string {
  if (s.length <= n) return s;
  return s.slice(0, n - 1) + "…";
}

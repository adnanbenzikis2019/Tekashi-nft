import { useMemo } from "react";

export default function Petals() {
  const petals = useMemo(
    () =>
      Array.from({ length: 14 }).map((_, i) => ({
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 12}s`,
        duration: `${10 + Math.random() * 16}s`,
        drift: `${-60 + Math.random() * 120}px`,
        size: `${6 + Math.random() * 10}px`,
        opacity: 0.35 + Math.random() * 0.4,
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      {petals.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            "--drift": p.drift,
          }}
        />
      ))}
    </div>
  );
}

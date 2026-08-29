import React, { useMemo } from "react";
import "./Effects.css";

const COLORS = ["#d4af37", "#e05d5d", "#6fbf73", "#f5e6c8", "#b0392b", "#4aa3df"];

export default function WinEffect({ effectKey }) {
  const pieces = useMemo(() => {
    return Array.from({ length: 60 }).map((_, i) => ({
      id: `${effectKey}-${i}`,
      left: Math.random() * 100,
      delay: Math.random() * 0.6,
      duration: 2.4 + Math.random() * 1.4,
      color: COLORS[i % COLORS.length],
      rotate: Math.random() * 360,
      size: 6 + Math.random() * 8,
    }));
  }, [effectKey]);

  return (
    <div className="win-effect" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti-piece"
          style={{
            left: `${p.left}%`,
            backgroundColor: p.color,
            width: p.size,
            height: p.size * 0.4,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            transform: `rotate(${p.rotate}deg)`,
          }}
        />
      ))}
      <div className="win-banner">
        <span>🏆 SUPERHIT! 🍿</span>
      </div>
    </div>
  );
}

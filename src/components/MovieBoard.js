import React from "react";

export default function MovieBoard({ display }) {
  return (
    <div className="movie-board">
      {display.split("").map((ch, i) => (
        <span
          key={i}
          className={`tile ${ch === " " ? "tile-space" : ""} ${
            ch === "_" ? "tile-blank" : "tile-filled"
          }`}
        >
          {ch === "_" ? "" : ch}
        </span>
      ))}
    </div>
  );
}

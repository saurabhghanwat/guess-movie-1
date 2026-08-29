import React from "react";
import "./StartOverlay.css";

export default function StartOverlay({ onStart }) {
  return (
    <div className="start-overlay">
      <div className="curtain curtain-left" />
      <div className="curtain curtain-right" />
      <div className="start-content">
        <p className="start-eyebrow">Now Showing</p>
        <h2>Guess the Movie</h2>
        <button className="start-btn" onClick={onStart}>
          🎬 Enter the Theatre
        </button>
        <p className="start-hint">Tap to start the soundtrack &amp; the show</p>
      </div>
    </div>
  );
}

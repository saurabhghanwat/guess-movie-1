import React from "react";
import "./Effects.css";

export default function LoseEffect({ effectKey }) {
  return (
    <div className="lose-effect" key={effectKey} aria-hidden="true">
      <div className="lose-flash" />
      <div className="lose-banner">
        <span>🎬 IT'S A CUT!</span>
      </div>
    </div>
  );
}

import React from "react";

const CLUE_LABELS = ["Actors", "Songs", "Famous Dialogue"];

export default function CluesPanel({ movie, clueLevel, onMoreClue }) {
  const clueValues = [
    [movie.hero, movie.heroine].filter((v) => v && v !== "-").join(" & "),
    movie.songs,
    movie.dialogue,
  ];

  return (
    <div className="clues-panel">
      {clueLevel === 0 ? (
        <button className="clue-btn" onClick={onMoreClue}>
          🎭 Reveal a Clue
        </button>
      ) : (
        <div className="clue-list">
          {clueValues.slice(0, clueLevel).map((val, i) => (
            <p key={i} className="clue-item">
              <strong>{CLUE_LABELS[i]}:</strong>{" "}
              {val && val !== "-" ? val : "No spoiler here… this clue was revealing the movie!"}
            </p>
          ))}
          {clueLevel < 3 && (
            <button className="clue-btn" onClick={onMoreClue}>
              🎭 Reveal Another Clue
            </button>
          )}
        </div>
      )}
    </div>
  );
}

import React from "react";
import { ALPHABET } from "../utils/gameLogic";

export default function Keyboard({ usedLetters, correctLetters, onGuess, disabled }) {
  return (
    <div className="keyboard">
      {ALPHABET.map((letter) => {
        const used = usedLetters.has(letter);
        const correct = correctLetters.has(letter);
        return (
          <button
            key={letter}
            className={`key ${used ? (correct ? "key-correct" : "key-wrong") : ""}`}
            disabled={used || disabled}
            onClick={() => onGuess(letter)}
          >
            {letter}
          </button>
        );
      })}
    </div>
  );
}

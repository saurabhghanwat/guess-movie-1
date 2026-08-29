import React, { useState } from "react";

export default function GuessInput({ onSubmit, disabled }) {
  const [value, setValue] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!value.trim()) return;
    onSubmit(value);
    setValue("");
  }

  return (
    <form className="guess-input" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Sure about it? Type the full movie name..."
        value={value}
        disabled={disabled}
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="submit" disabled={disabled}>
        Submit
      </button>
    </form>
  );
}

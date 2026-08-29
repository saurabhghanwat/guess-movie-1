// Core game logic helpers for the Guess-the-Movie game.

export const VOWELS = ["A", "E", "I", "O", "U"];

export const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export const MAX_WRONG_GUESSES = 5;

export function isLetter(ch) {
  return /[A-Za-z]/.test(ch);
}

/** Unique uppercase letters that actually appear in the title. */
export function uniqueLetters(title) {
  const set = new Set();
  for (const ch of title.toUpperCase()) {
    if (isLetter(ch)) set.add(ch);
  }
  return set;
}

/** Picks a random movie for the given language, avoiding recently seen ids. */
export function pickRandomMovie(movies, language, excludeIds = []) {
  const pool = movies.filter(
    (m) => m.language === language && !excludeIds.includes(m.id)
  );
  const source = pool.length > 0 ? pool : movies.filter((m) => m.language === language);
  if (source.length === 0) return null;
  return source[Math.floor(Math.random() * source.length)];
}

/** Number of words in the movie title (used to show a "X words" hint). */
export function countWords(title) {
  return title.trim().split(/\s+/).filter(Boolean).length;
}

/**
 * Builds the set of letters revealed to the player before any guessing.
 * Only 20-30% of the distinct letters are pre-revealed.
 * Hindi / Marathi prioritize vowels first ("diacritic" hint) within that cap;
 * English picks a random subset within the same cap.
 */
export function buildInitialRevealed(title, language) {
  const letters = Array.from(uniqueLetters(title));
  const revealed = new Set();
  if (letters.length === 0) return revealed;

  const percent = 0.2 + Math.random() * 0.1; // 20-30%
  const revealCount = Math.max(1, Math.round(letters.length * percent));

  let ordered;
  if (language === "Hindi" || language === "Marathi") {
    const vowels = letters.filter((l) => VOWELS.includes(l));
    const consonants = letters.filter((l) => !VOWELS.includes(l)).sort(() => Math.random() - 0.5);
    ordered = [...vowels, ...consonants];
  } else {
    ordered = [...letters].sort(() => Math.random() - 0.5);
  }

  ordered.slice(0, revealCount).forEach((l) => revealed.add(l));
  return revealed;
}

/** Renders the title as blanks, revealing letters that are in `revealed`. */
export function getDisplayTitle(title, revealed) {
  return title
    .split("")
    .map((ch) => {
      if (!isLetter(ch)) return ch;
      return revealed.has(ch.toUpperCase()) ? ch : "_";
    })
    .join("");
}

export function isWordComplete(title, revealed) {
  for (const ch of title.toUpperCase()) {
    if (isLetter(ch) && !revealed.has(ch)) return false;
  }
  return true;
}

export function normalize(str) {
  return str.trim().toUpperCase().replace(/\s+/g, " ");
}

export function isCorrectGuess(guess, title) {
  return normalize(guess) === normalize(title);
}

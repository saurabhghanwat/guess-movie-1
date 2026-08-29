import React, { useCallback, useEffect, useState } from "react";
import "./App.css";
import moviesData from "./data/movies.json";
import LanguageSelector from "./components/LanguageSelector";
import MovieBoard from "./components/MovieBoard";
import Keyboard from "./components/Keyboard";
import CluesPanel from "./components/CluesPanel";
import GuessInput from "./components/GuessInput";
import MusicPlayer from "./components/MusicPlayer";
import StartOverlay from "./components/StartOverlay";
import WinEffect from "./components/WinEffect";
import LoseEffect from "./components/LoseEffect";
import {
  MAX_WRONG_GUESSES,
  buildInitialRevealed,
  countWords,
  getDisplayTitle,
  isCorrectGuess,
  isWordComplete,
  pickRandomMovie,
  uniqueLetters,
} from "./utils/gameLogic";

const HISTORY_LIMIT = 20;

export default function App() {
  const [language, setLanguage] = useState("Hindi");
  const [movie, setMovie] = useState(null);
  const [history, setHistory] = useState([]);
  const [revealed, setRevealed] = useState(new Set());
  const [usedLetters, setUsedLetters] = useState(new Set());
  const [wrongCount, setWrongCount] = useState(0);
  const [clueLevel, setClueLevel] = useState(0);
  const [status, setStatus] = useState("playing"); // playing | won | lost
  const [message, setMessage] = useState("");
  const [showStart, setShowStart] = useState(true);
  const [musicEnabled, setMusicEnabled] = useState(false);

  const startGame = useCallback(
    (lang, excludeIds) => {
      const next = pickRandomMovie(moviesData, lang, excludeIds);
      if (!next) return;
      setMovie(next);
      setRevealed(buildInitialRevealed(next.title, lang));
      setUsedLetters(new Set());
      setWrongCount(0);
      setClueLevel(0);
      setStatus("playing");
      setMessage("");
      setHistory((h) => [next.id, ...h].slice(0, HISTORY_LIMIT));
    },
    []
  );

  useEffect(() => {
    startGame("Hindi", []);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleLanguageChange(lang) {
    setLanguage(lang);
    startGame(lang, []);
    // Clicking a language pill is itself a user gesture, so it can unlock audio too.
    setShowStart(false);
    setMusicEnabled(true);
  }

  function handleSkip() {
    startGame(language, history);
  }

  function handleMoreClue() {
    setClueLevel((c) => Math.min(c + 1, 3));
  }

  function handleStart() {
    setShowStart(false);
    setMusicEnabled(true);
  }

  function handleLetterGuess(letter) {
    if (status !== "playing" || !movie) return;
    const titleLetters = uniqueLetters(movie.title);
    const nextUsed = new Set(usedLetters).add(letter);
    setUsedLetters(nextUsed);

    if (titleLetters.has(letter)) {
      const nextRevealed = new Set(revealed).add(letter);
      setRevealed(nextRevealed);
      if (isWordComplete(movie.title, nextRevealed)) {
        setStatus("won");
        setMessage("🎉 You guessed it right!");
      }
    } else {
      const nextWrong = wrongCount + 1;
      setWrongCount(nextWrong);
      if (nextWrong >= MAX_WRONG_GUESSES) {
        setStatus("lost");
        setRevealed(titleLetters);
        setMessage(`😔 Out of chances! It was "${movie.title}".`);
      } else {
        setMessage(`"${letter}" is not in the name. Chances left: ${MAX_WRONG_GUESSES - nextWrong}`);
      }
    }
  }

  function handleFullGuess(text) {
    if (status !== "playing" || !movie) return;
    if (isCorrectGuess(text, movie.title)) {
      setRevealed(uniqueLetters(movie.title));
      setStatus("won");
      setMessage("🎉 Spot on! You guessed it right!");
    } else {
      const nextWrong = wrongCount + 1;
      setWrongCount(nextWrong);
      if (nextWrong >= MAX_WRONG_GUESSES) {
        setStatus("lost");
        setRevealed(uniqueLetters(movie.title));
        setMessage(`😔 Out of chances! It was "${movie.title}".`);
      } else {
        setMessage(`Not quite right. Chances left: ${MAX_WRONG_GUESSES - nextWrong}`);
      }
    }
  }

  if (!movie) {
    return <div className="loading">Loading the projector reel…</div>;
  }

  const display = getDisplayTitle(movie.title, revealed);
  const correctLetters = new Set([...usedLetters].filter((l) => revealed.has(l)));
  const gameOver = status !== "playing";
  const wordCount = countWords(movie.title);

  return (
    <div className="app">
      {showStart && <StartOverlay onStart={handleStart} />}
      {status === "won" && <WinEffect effectKey={movie.id} />}
      {status === "lost" && <LoseEffect effectKey={movie.id} />}
      <div className="film-grain" />
      <div className="film-strip film-strip-top" />
      <header className="header">
        <h1 className="site-title">🎬 Guess the Movie</h1>
        <p className="tagline">Lights, camera, guess!</p>
        <LanguageSelector language={language} onChange={handleLanguageChange} />
      </header>

      <main className="game-panel">
        <div className="chances">
          {Array.from({ length: MAX_WRONG_GUESSES }).map((_, i) => (
            <span key={i} className={`reel ${i < wrongCount ? "reel-lost" : ""}`}>
              🎞️
            </span>
          ))}
          <span className="chances-label">
            Chances left: {MAX_WRONG_GUESSES - wrongCount}/{MAX_WRONG_GUESSES}
          </span>
        </div>

        <MovieBoard display={display} />
        <p className="word-count">
          🎞️ {wordCount} word{wordCount > 1 ? "s" : ""}
        </p>

        {message && (
          <p className={`message ${status === "won" ? "message-win" : status === "lost" ? "message-lose" : ""}`}>
            {message}
          </p>
        )}

        {!gameOver && (
          <>
            <GuessInput onSubmit={handleFullGuess} disabled={gameOver} />
            <Keyboard
              usedLetters={usedLetters}
              correctLetters={correctLetters}
              onGuess={handleLetterGuess}
              disabled={gameOver}
            />
          </>
        )}

        <CluesPanel movie={movie} clueLevel={clueLevel} onMoreClue={handleMoreClue} />

        <div className="actions">
          <button className="skip-btn" onClick={handleSkip}>
            {gameOver ? "🎬 Next Movie" : "⏭️ Skip this Movie"}
          </button>
        </div>
      </main>

      <footer className="footer">
        <p>Made for movie buffs 🍿 — {movie.language} edition</p>
      </footer>
      <div className="film-strip film-strip-bottom" />
      <MusicPlayer language={language} enabled={musicEnabled} />
    </div>
  );
}

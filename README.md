# Guess the Movie 🎬

A single-page, cinema-themed movie name guessing game with Hindi (default), English and Marathi modes, built with Create React App.

## How the game works

- Pick a language: **Hindi**, **English**, or **Marathi**. Movies are pulled from the provided dataset (`movie_guessing_game_movies.xlsx`, already converted to [src/data/movies.json](src/data/movies.json)) filtered by that language category.
- **Hindi / Marathi mode**: only vowels ("diacritics") plus one random consonant are revealed; every other letter is blank.
- **English mode**: roughly half the letters are pre-revealed, the rest are blank.
- Click a letter on the on-screen alphabet to guess it. Correct letters reveal all their occurrences; wrong letters cost one of **5 total chances**.
- Sure of the answer? Type it directly into the guess box instead of picking letters — a wrong full guess also costs a chance.
- Stuck? Tap **Reveal a Clue** to see actors, then songs, then the famous dialogue (one clue tier unlocked per click).
- Don't like the movie you got? Hit **Skip this Movie** to fetch another one at any time.
- Run out of chances → the answer is revealed and you can move to the next movie. Guess correctly → celebrate and continue.
- A background YouTube-powered radio player picks a random song from the matching language playlist (Hindi/English/Marathi), shuffles on every language switch, and offers Prev / Play-Pause / Next controls in a small corner widget.
- Winning triggers a confetti burst; losing triggers a "cut!" flash — both keep the filmy theme.
- Fully responsive layout for mobile screens.

### About the music player

Because browsers block autoplaying audio until the visitor interacts with the page, the site opens with a cinema-curtain **"Enter the Theatre"** overlay — clicking it is the one required tap that starts the soundtrack. After that, switching languages automatically swaps to a random track from that language's playlist, and playback loops with shuffle turned on so a new song keeps playing automatically.

The playlists are the exact YouTube Music playlists you provided, played through the YouTube IFrame Player API (video is hidden, only audio/controls are shown). A few tracks inside auto-generated YouTube "radio"/"album" playlists have embedding disabled by their rights holders — if that happens, the player automatically skips to the next track.

## Project structure

```
public/index.html          Page shell + fonts
src/index.js / index.css   App bootstrap
src/App.js / App.css       Main single-page game screen + cinema theme
src/data/movies.json        Movie dataset (extracted from the Excel sheet)
src/utils/gameLogic.js      Word-reveal, scoring and picking logic
src/components/             LanguageSelector, MovieBoard, Keyboard, CluesPanel, GuessInput
```

## Running it yourself

This project was scaffolded by hand (no CLI was run for you). When you're ready:

```
npm install
npm start
```

Then open the printed local URL in your browser.

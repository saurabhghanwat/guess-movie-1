import React, { useEffect, useRef, useState } from "react";
import "./MusicPlayer.css";
import PLAYLISTS from "../data/playlists";
import { loadYouTubeApi } from "../utils/youtube";

const MAX_ERROR_STREAK = 8;

export default function MusicPlayer({ language, enabled }) {
  const playerRef = useRef(null);
  const builtForLanguage = useRef(null);
  const errorStreak = useRef(0);
  const [instanceId, setInstanceId] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [title, setTitle] = useState("");
  const [loadFailed, setLoadFailed] = useState(false);

  // Whenever we're enabled for a language we haven't built a player for yet,
  // tear down any existing player and mount a brand-new container for it.
  // Rebuilding from scratch (rather than reusing loadPlaylist) avoids stale
  // shuffle/loop state carrying over between completely different playlists.
  useEffect(() => {
    if (!enabled) return;
    if (builtForLanguage.current === language) return;

    if (playerRef.current) {
      try {
        playerRef.current.destroy();
      } catch (err) {
        // player may already be gone — safe to ignore
      }
      playerRef.current = null;
    }
    setIsPlaying(false);
    setTitle("");
    setLoadFailed(false);
    errorStreak.current = 0;
    setInstanceId((n) => n + 1);
  }, [enabled, language]);

  // Create the actual YouTube player against the freshly mounted container.
  useEffect(() => {
    if (!enabled || playerRef.current) return;
    let cancelled = false;
    const langForThisBuild = language;

    loadYouTubeApi().then((YT) => {
      if (cancelled) return;
      playerRef.current = new YT.Player(`yt-audio-player-${instanceId}`, {
        height: "0",
        width: "0",
        playerVars: {
          listType: "playlist",
          list: PLAYLISTS[langForThisBuild],
          autoplay: 1,
          playsinline: 1,
        },
        events: {
          onReady: (e) => {
            builtForLanguage.current = langForThisBuild;
            e.target.setShuffle(true);
            e.target.setLoop(true);
            e.target.playVideo();
          },
          onStateChange: (e) => {
            if (e.data === window.YT.PlayerState.PLAYING) {
              errorStreak.current = 0;
              setLoadFailed(false);
              setIsPlaying(true);
              const data = e.target.getVideoData();
              setTitle(data && data.title ? data.title : "Now Playing");
            } else if (e.data === window.YT.PlayerState.PAUSED) {
              setIsPlaying(false);
            }
          },
          onError: () => {
            // Some tracks in auto-generated playlists disable embedding — skip them.
            errorStreak.current += 1;
            if (errorStreak.current < MAX_ERROR_STREAK && playerRef.current) {
              playerRef.current.nextVideo();
            } else {
              setLoadFailed(true);
            }
          },
        },
      });
    });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [instanceId, enabled]);

  useEffect(() => {
    return () => {
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch (err) {
          // ignore cleanup errors
        }
      }
    };
  }, []);

  function togglePlay() {
    if (!playerRef.current) return;
    if (isPlaying) playerRef.current.pauseVideo();
    else playerRef.current.playVideo();
  }

  function playNext() {
    if (!playerRef.current) return;
    playerRef.current.nextVideo();
  }

  function playPrev() {
    if (!playerRef.current) return;
    playerRef.current.previousVideo();
  }

  return (
    <div className={`music-widget ${enabled ? "" : "music-widget-hidden"}`}>
      <div id={`yt-audio-player-${instanceId}`} key={instanceId} className="music-iframe-slot" />
      <span className={`vinyl ${isPlaying ? "vinyl-spin" : ""}`}>💿</span>
      <div className="music-info">
        <span className="music-lang">{language} Radio</span>
        <span className="music-title">
          {loadFailed ? "Playlist unavailable — tap ⏭" : title || "Tuning in…"}
        </span>
      </div>
      <div className="music-controls">
        <button aria-label="Previous song" onClick={playPrev}>
          ⏮
        </button>
        <button aria-label={isPlaying ? "Pause" : "Play"} onClick={togglePlay}>
          {isPlaying ? "⏸" : "▶"}
        </button>
        <button aria-label="Next song" onClick={playNext}>
          ⏭
        </button>
      </div>
    </div>
  );
}

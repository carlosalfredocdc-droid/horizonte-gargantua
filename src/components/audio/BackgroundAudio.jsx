import { useEffect, useRef, useState } from 'react';

const AUDIO_SRC = './audio/theme.mp3';

/**
 * Ambient soundtrack controller.
 * Attempts autoplay immediately on page load; if the browser blocks unmuted
 * autoplay before a gesture, automatically starts on the very first interaction
 * (click, tap, scroll, or keypress). Includes a minimal mute/unmute toggle.
 */
export default function BackgroundAudio() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    audio.loop = true;
    audio.volume = 0.72;

    let unlocked = false;

    const removeUnlockListeners = () => {
      window.removeEventListener('pointerdown', tryPlay);
      window.removeEventListener('touchstart', tryPlay);
      window.removeEventListener('keydown', tryPlay);
      window.removeEventListener('wheel', tryPlay);
    };

    const tryPlay = () => {
      if (!audio || unlocked) return;
      const promise = audio.play();
      if (promise && typeof promise.then === 'function') {
        promise
          .then(() => {
            unlocked = true;
            setPlaying(true);
            removeUnlockListeners();
          })
          .catch(() => {
            setPlaying(false);
          });
      }
    };

    // Try autoplay immediately when entering the page
    tryPlay();

    // Fallback unlock for browsers that require a first user gesture
    window.addEventListener('pointerdown', tryPlay, { passive: true });
    window.addEventListener('touchstart', tryPlay, { passive: true });
    window.addEventListener('keydown', tryPlay);
    window.addEventListener('wheel', tryPlay, { passive: true });

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);

    return () => {
      removeUnlockListeners();
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
    };
  }, []);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  };

  return (
    <>
      <audio ref={audioRef} src={AUDIO_SRC} preload="auto" autoPlay loop />
      <button
        type="button"
        className={`audio-toggle-btn${playing ? ' is-playing' : ''}`}
        onClick={toggleAudio}
        aria-label={playing ? 'Silenciar música' : 'Reproducir música'}
        title={playing ? 'Silenciar música' : 'Reproducir música'}
      >
        <span className="audio-dot" />
        <span>{playing ? 'SONIDO' : 'REPRODUCIR'}</span>
      </button>
    </>
  );
}

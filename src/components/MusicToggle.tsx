import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export interface MusicToggleHandle {
  play: () => void;
}

const MusicToggle = forwardRef<MusicToggleHandle>(function MusicToggle(_props, ref) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  async function playMusic(reportError: boolean) {
    const audio = audioRef.current;
    if (!audio || !audio.paused) return;

    setHasError(false);
    try {
      audio.volume = 0.35;
      await audio.play();
    } catch {
      if (reportError) setHasError(true);
    }
  }

  useImperativeHandle(ref, () => ({ play: () => { void playMusic(false); } }));

  useEffect(() => {
    void playMusic(false);
  }, []);

  async function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    await playMusic(true);
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}music/engagement-instrumental.wav`}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => {
          setIsPlaying(false);
          setHasError(true);
        }}
      />
      <div className="music-control">
        <button
          className="music-toggle"
          type="button"
          onClick={toggleMusic}
          aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
          aria-pressed={isPlaying}
        >
          {isPlaying ? <Volume2 size={16} aria-hidden="true" /> : <VolumeX size={16} aria-hidden="true" />}
          <span>{isPlaying ? 'Music on' : 'Play music'}</span>
        </button>
        {hasError && <span className="music-error" role="status">Music could not be played.</span>}
      </div>
    </>
  );
});

export default MusicToggle;

import { useEffect, useRef } from 'react';

export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.35;
    audio.currentTime = 0;
    void audio.play().catch((error: unknown) => {
      if (error instanceof DOMException && error.name === 'NotAllowedError') {
        console.info('Background music autoplay was blocked by the browser.');
        return;
      }
      console.error('Background music failed to play.', error);
    });
  }, []);

  return (
    <audio
      ref={audioRef}
      src={`${import.meta.env.BASE_URL}music/engagement-instrumental.wav`}
      loop
      preload="auto"
      aria-hidden="true"
      onError={() => console.error('Background music could not be loaded.')}
    />
  );
}

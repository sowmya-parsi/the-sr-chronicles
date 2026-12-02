import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export interface BackgroundMusicHandle {
  start: () => void;
}

const BackgroundMusic = forwardRef<BackgroundMusicHandle>(function BackgroundMusic(_props, ref) {
  const audioRef = useRef<HTMLAudioElement>(null);

  useImperativeHandle(ref, () => ({
    start() {
      const audio = audioRef.current;
      if (!audio || !audio.paused) return;

      audio.volume = 0.35;
      if (audio.ended || audio.currentTime > 0) audio.currentTime = 0;
      void audio.play().catch((error: unknown) => {
        console.error('Background music failed to play after opening the invitation.', error);
      });
    },
  }));

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.35;
    void audio.play().catch((error: unknown) => {
      if (error instanceof DOMException && error.name === 'NotAllowedError') {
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
});

export default BackgroundMusic;

import { useState, useRef, useEffect } from 'react';

const AudioControl = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
    }
  }, []);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="fixed top-6 right-6 z-50">
      <button
        onClick={toggleAudio}
        className="w-14 h-14 rounded-full bg-gradient-to-br from-neural-primary/20 to-neural-secondary/20 
                   backdrop-blur-md border border-neural-primary/30 flex items-center justify-center
                   hover:scale-110 transition-all duration-300 hover:shadow-lg hover:shadow-neural-primary/50
                   text-3xl"
        aria-label={isPlaying ? 'Pausar música' : 'Tocar música'}
      >
        {isPlaying ? '⏸️' : '🎵'}
      </button>
      <audio ref={audioRef} loop>
        <source src="/src/assets/theme.mp3" type="audio/mpeg" />
      </audio>
    </div>
  );
};

export default AudioControl;

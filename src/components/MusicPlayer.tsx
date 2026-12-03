import { useEffect, useRef, useState } from 'react';
import { Music2, Play, Pause } from 'lucide-react';

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [showLabel, setShowLabel] = useState(false);
  const [autoPlayBlocked, setAutoPlayBlocked] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.4;

    const startMusic = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
        setAutoPlayBlocked(false);
      } catch {
        setIsPlaying(false);
        setAutoPlayBlocked(true);
      }
    };

    void startMusic();

    return () => {
      audio.pause();
    };
  }, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
        setAutoPlayBlocked(false);
      } catch {
        setIsPlaying(false);
        setAutoPlayBlocked(true);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/background_music.mp3"
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <div className="fixed bottom-5 right-5 z-[100] flex items-center gap-3">
        {showLabel && (
          <div className="rounded-xl border border-white/10 bg-[#131a26]/95 [.light_&]:bg-white/95 [.light_&]:border-slate-200 px-4 py-2.5 shadow-lg backdrop-blur-md">
            <p className="text-xs font-semibold text-white">Background Music</p>
            <p className="mt-0.5 text-[11px] text-white/60">
              {isPlaying
                ? 'Now playing'
                : autoPlayBlocked
                  ? 'Click play to start'
                  : 'Music paused'}
            </p>
          </div>
        )}

        <button
          type="button"
          onClick={() => void toggleMusic()}
          onMouseEnter={() => setShowLabel(true)}
          onMouseLeave={() => setShowLabel(false)}
          onFocus={() => setShowLabel(true)}
          onBlur={() => setShowLabel(false)}
          aria-label={isPlaying ? 'Turn music off' : 'Turn music on'}
          title={isPlaying ? 'Turn music off' : 'Turn music on'}
          className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#131a26] [.light_&]:bg-white [.light_&]:border-slate-300 shadow-lg transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]"
        >
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-full bg-[#1e293b] [.light_&]:bg-slate-100 text-[#60a5fa] [.light_&]:text-[#2563eb] ${
              isPlaying ? 'animate-spin' : ''
            }`}
            style={{ animationDuration: '5s' }}
          >
            <Music2 size={14} />
          </div>

          <span className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#0b0f17] [.light_&]:border-white bg-[#2563eb] text-white">
            {isPlaying ? (
              <Pause size={10} fill="currentColor" />
            ) : (
              <Play size={10} fill="currentColor" />
            )}
          </span>
        </button>
      </div>
    </>
  );
}

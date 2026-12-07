import { useEffect, useState } from 'react';
import { ArrowUp, Volume2, VolumeX } from 'lucide-react';
import { ambientSoundEngine } from '../utils/ambientAudio';

export function AmbientControls() {
  const [audioOn, setAudioOn] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 520);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      ambientSoundEngine.stop();
    };
  }, []);

  const toggleAudio = () => {
    if (audioOn) {
      ambientSoundEngine.stop();
      setAudioOn(false);
    } else {
      const started = ambientSoundEngine.start();
      setAudioOn(started);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-30 flex items-center gap-2.5">
      <button
        type="button"
        onClick={toggleAudio}
        aria-pressed={audioOn}
        aria-label={audioOn ? 'Mute ambient soundscape' : 'Enable ambient soundscape'}
        className={`inline-flex h-11 items-center gap-2 rounded-lg border px-3.5 text-xs font-medium backdrop-blur-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
          audioOn
            ? 'border-[#E86A28]/70 bg-[#151821]/95 text-[#F4F1EA]'
            : 'border-white/10 bg-[#101218]/90 text-[#A1A6B3] hover:border-white/25 hover:text-[#F4F1EA]'
        }`}
      >
        {audioOn ? (
          <Volume2 className="h-4 w-4 text-[#E86A28]" aria-hidden="true" />
        ) : (
          <VolumeX className="h-4 w-4" aria-hidden="true" />
        )}
        <span className="hidden sm:inline">{audioOn ? 'Ambient: On' : 'Ambient: Off'}</span>
      </button>

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-[#101218]/90 text-[#A1A6B3] backdrop-blur-md transition-colors duration-150 hover:border-[#E86A28]/60 hover:text-[#F4F1EA]"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

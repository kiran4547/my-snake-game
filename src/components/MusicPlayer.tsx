import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, Volume2, VolumeX, Terminal } from 'lucide-react';

const TRACKS = [
  {
    id: 'SYS_AUDIO_01',
    title: 'ALG: NEURAL_BETA_V1',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3'
  },
  {
    id: 'SYS_AUDIO_02',
    title: 'ALG: SYNAPTIC_DECAY',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3'
  },
  {
    id: 'SYS_AUDIO_03',
    title: 'ALG: GHOST_IN_MACHINE',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3'
  }
];

export function MusicPlayer() {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio(TRACKS[currentTrack].src);
    audioRef.current.loop = true; // Loop track until manually skipped for erratic behavior vibe
    
    const updateProgress = () => {
      if (audioRef.current) {
        setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100);
      }
    };

    audioRef.current.addEventListener('timeupdate', updateProgress);
    
    if (isPlaying) {
      audioRef.current.play().catch(e => console.log('Audio autoplay blocked', e));
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.removeEventListener('timeupdate', updateProgress);
        audioRef.current.pause();
      }
    };
  }, [currentTrack]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log('Audio autoplay blocked', e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const handleSkip = () => {
    setCurrentTrack((prev) => (prev + 1) % TRACKS.length);
  };

  const activeTrack = TRACKS[currentTrack];

  return (
    <div className="w-full max-w-sm border-2 border-fuchsia-500 glow-border-magenta bg-black/80 p-4">
      <div className="flex items-center justify-between border-b-2 border-fuchsia-500/50 pb-2 mb-4">
        <div className="flex items-center gap-2 text-fuchsia-400">
          <Terminal size={18} className="animate-pulse" />
          <h2 className="text-xl font-display tracking-tighter" data-text="AURAL_SYS">AURAL_SYS</h2>
        </div>
        <div className="flex gap-2">
           <button onClick={() => setIsMuted(!isMuted)} className="text-fuchsia-500 hover:text-cyan-400 transition-colors cursor-pointer">
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        </div>
      </div>

      <div className="mb-4">
        <div className="text-sm text-cyan-400 mb-1 glitch-text" data-text={activeTrack.id}>
          {activeTrack.id}
        </div>
        <div className="text-lg text-fuchsia-300 font-bold glow-text-magenta animate-pulse truncate uppercase">
          {activeTrack.title}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 bg-fuchsia-950 border border-fuchsia-800 mb-4 relative overflow-hidden">
        <div 
          className="absolute top-0 left-0 h-full bg-cyan-400 glow-border-cyan transition-all duration-300 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex justify-between items-center">
        <div className="text-xs text-fuchsia-500">
          STATUS: {isPlaying ? 'STREAMING' : 'IDLE'}
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2 border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all glow-border-cyan cursor-pointer"
          >
            {isPlaying ? <Pause size={20} /> : <Play size={20} />}
          </button>
          <button 
            onClick={handleSkip}
            className="p-2 border border-fuchsia-500 text-fuchsia-500 hover:bg-fuchsia-500 hover:text-black transition-all glow-border-magenta cursor-pointer"
          >
            <SkipForward size={20} />
          </button>
        </div>
      </div>
      
      {isPlaying && (
        <div className="mt-4 flex gap-1 h-4 items-end overflow-hidden">
          {[...Array(12)].map((_, i) => (
            <div 
              key={i} 
              className="w-full bg-cyan-400"
              style={{
                height: `${Math.max(20, Math.random() * 100)}%`,
                animation: `flicker ${0.1 + Math.random() * 0.3}s infinite alternate`
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { soundManager } from '../../utils/audio';

export const SoundToggle: React.FC = () => {
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    setIsMuted(soundManager.getMuted());
  }, []);

  const toggleSound = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    soundManager.setMuted(nextMuted);
    if (!nextMuted) {
      soundManager.playSuccess();
    }
  };

  return (
    <button
      onClick={toggleSound}
      title={isMuted ? 'Unmute UI Sound Effects' : 'Mute UI Sound Effects'}
      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 hover:border-indigo-500/30 text-slate-300 hover:text-white transition-all text-xs"
      aria-label="Toggle Sound Effects"
    >
      {isMuted ? (
        <VolumeX className="w-3.5 h-3.5 text-slate-400" />
      ) : (
        <Volume2 className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
      )}
      <span className="hidden sm:inline font-mono">{isMuted ? 'FX OFF' : 'FX ON'}</span>
    </button>
  );
};

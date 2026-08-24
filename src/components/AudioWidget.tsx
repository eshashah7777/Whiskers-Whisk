/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Music, Bell, Sparkles, Play, Pause, Heart } from 'lucide-react';
import { soundEngine } from '../utils/audio';

export const AudioWidget: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const unsubscribe = soundEngine.subscribe((playing) => {
      setIsPlaying(playing);
    });

    // Auto-listen to user gesture to unlock Web Audio context
    const handleGesture = () => {
      soundEngine.initCtx();
      setHasInteracted(true);
    };

    window.addEventListener('click', handleGesture);
    window.addEventListener('touchstart', handleGesture);
    window.addEventListener('keydown', handleGesture);

    return () => {
      unsubscribe();
      window.removeEventListener('click', handleGesture);
      window.removeEventListener('touchstart', handleGesture);
      window.removeEventListener('keydown', handleGesture);
    };
  }, []);

  const handleTogglePlay = () => {
    soundEngine.initCtx();
    soundEngine.toggleMusic();
    setHasInteracted(true);
  };

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundEngine.toggleMute();
    setIsMuted(soundEngine.getIsMuted());
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    soundEngine.setVolume(val);
    if (isMuted && val > 0) {
      soundEngine.toggleMute();
      setIsMuted(false);
    }
  };

  const handlePlayChime = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundEngine.initCtx();
    soundEngine.playWelcomeChime();
    setHasInteracted(true);
  };

  const handlePlayPurr = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundEngine.initCtx();
    soundEngine.playPurrSound();
    setHasInteracted(true);
  };

  return (
    <>
      {/* Top Floating Prompt if music is not playing yet */}
      {!isPlaying && (
        <div className="fixed bottom-20 right-6 z-40 animate-bounce duration-1000">
          <button
            onClick={handleTogglePlay}
            className="bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-xl border-2 border-dusty-rose text-espresso flex items-center gap-3 cursor-pointer hover:bg-rose-50/90 transition-all group"
          >
            <div className="w-8 h-8 rounded-full bg-dusty-rose text-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
              <Play className="w-4 h-4 fill-white ml-0.5" />
            </div>
            <div className="text-left">
              <div className="text-xs font-bold font-heading text-dusty-rose flex items-center gap-1.5">
                <span>Play Cozy Music</span>
                <Sparkles className="w-3 h-3 text-amber-400 animate-spin" style={{ animationDuration: '4s' }} />
              </div>
              <p className="text-[11px] text-warm-brown font-body">Tap to hear calm café melodies & bells</p>
            </div>
          </button>
        </div>
      )}

      {/* Floating Audio Controller in bottom right */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center">
        <div className="bg-white/95 backdrop-blur-md border border-rose-200 shadow-lg rounded-full px-3 py-2 flex items-center gap-3">
          
          {/* Main Play/Pause Button */}
          <button
            onClick={handleTogglePlay}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-sm ${
              isPlaying 
                ? 'bg-dusty-rose text-white ring-2 ring-rose-200' 
                : 'bg-blush-pink text-espresso hover:bg-rose-200'
            }`}
            title={isPlaying ? 'Pause cozy music' : 'Play cozy music'}
            aria-label={isPlaying ? 'Pause cozy music' : 'Play cozy music'}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-white" />
            ) : (
              <Play className="w-4 h-4 fill-espresso ml-0.5 text-espresso" />
            )}
          </button>

          {/* Quick Audio Test FX: Chime & Purr */}
          <div className="flex items-center gap-1.5 border-x border-rose-100 px-2">
            <button
              onClick={handlePlayChime}
              className="px-2 py-1 rounded-full bg-blush-pink/60 hover:bg-blush-pink text-[11px] font-accent font-semibold text-espresso flex items-center gap-1 transition-colors cursor-pointer"
              title="Play Sparkling Welcome Chime"
            >
              <Bell className="w-3 h-3 text-dusty-rose" />
              <span>Chime</span>
            </button>

            <button
              onClick={handlePlayPurr}
              className="px-2 py-1 rounded-full bg-blush-pink/60 hover:bg-blush-pink text-[11px] font-accent font-semibold text-espresso flex items-center gap-1 transition-colors cursor-pointer"
              title="Play Cat Purr & Meow Sound"
            >
              <Heart className="w-3 h-3 text-dusty-rose fill-dusty-rose" />
              <span>Purr</span>
            </button>
          </div>

          {/* Volume Control */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={handleToggleMute}
              className="p-1 text-warm-brown hover:text-dusty-rose transition-colors cursor-pointer"
              title={isMuted ? 'Unmute' : 'Mute'}
              aria-label={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-rose-500" /> : <Volume2 className="w-4 h-4 text-espresso" />}
            </button>

            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="w-16 h-1.5 bg-rose-100 rounded-lg appearance-none cursor-pointer accent-dusty-rose"
              title={`Volume: ${Math.round(volume * 100)}%`}
              aria-label="Music volume"
            />
          </div>

        </div>
      </div>
    </>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AMBIENT_SOUNDSCAPES } from '../data/aetheriaData';
import { getAmbientSynth } from '../utils/audioSynth';
import { 
  Play, 
  Square, 
  Volume2, 
  VolumeX, 
  Timer, 
  Wind, 
  CloudRain, 
  Waves, 
  Bell, 
  Heart,
  EyeOff
} from 'lucide-react';

export default function SoundscapePlayer() {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [volume, setVolume] = useState(0.4);
  const [isMuted, setIsMuted] = useState(false);
  const [activeTimer, setActiveTimer] = useState<number | null>(null); // in minutes
  const [timerRemaining, setTimerRemaining] = useState<number | null>(null); // in seconds
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathState, setBreathState] = useState<'Inhale' | 'Retain' | 'Exhale'>('Inhale');
  const [breathCount, setBreathCount] = useState(0);

  const countdownRef = useRef<any>(null);
  const breathAnimRef = useRef<any>(null);
  const synth = getAmbientSynth();

  // Handle Sound Playback activation
  const handlePlaySound = (soundId: string) => {
    const sound = AMBIENT_SOUNDSCAPES.find(s => s.id === soundId);
    if (!sound || !sound.synthType) return;

    if (playingId === soundId) {
      // Toggle off
      synth.stop();
      setPlayingId(null);
    } else {
      // Start synthesis
      synth.start(sound.synthType);
      synth.setVolume(isMuted ? 0 : volume);
      setPlayingId(soundId);
    }
  };

  const handleStopAll = () => {
    synth.stop();
    setPlayingId(null);
  };

  // Adjust volume
  useEffect(() => {
    synth.setVolume(isMuted ? 0 : volume);
  }, [volume, isMuted]);

  // Handle sleep timer countdown
  useEffect(() => {
    if (activeTimer !== null) {
      setTimerRemaining(activeTimer * 60);
    } else {
      setTimerRemaining(null);
    }
  }, [activeTimer]);

  useEffect(() => {
    if (timerRemaining !== null) {
      if (timerRemaining <= 0) {
        handleStopAll();
        setActiveTimer(null);
        setTimerRemaining(null);
        return;
      }
      countdownRef.current = setTimeout(() => {
        setTimerRemaining(prev => (prev !== null ? prev - 1 : null));
      }, 1000);
    }

    return () => {
      if (countdownRef.current) clearTimeout(countdownRef.current);
    };
  }, [timerRemaining]);

  // Coherence Breathing cycle logic (5.5s inhale, 1s retain, 5.5s exhale)
  useEffect(() => {
    let timer: any;
    if (breathingActive) {
      const breathCycle = () => {
        setBreathState('Inhale');
        timer = setTimeout(() => {
          setBreathState('Retain');
          timer = setTimeout(() => {
            setBreathState('Exhale');
            timer = setTimeout(() => {
              setBreathCount(prev => prev + 1);
              breathCycle();
            }, 5500);
          }, 1000);
        }, 5500);
      };
      breathCycle();
    } else {
      if (timer) clearTimeout(timer);
      setBreathCount(0);
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [breathingActive]);

  const soundIconMap: { [key: string]: any } = {
    Wind: Wind,
    CloudRain: CloudRain,
    Waves: Waves,
    Bell: Bell
  };

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <section
      id="sounds"
      className="py-24 md:py-36 bg-cream-100 relative overflow-hidden border-b border-cream-205"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Left Description and Sound Selectors */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="text-[10px] tracking-[0.25em] font-mono text-earth-500 uppercase block">
                // SENSORY CHANNELS
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-earth-900 leading-tight">
                Quiet Ambient Soundscapes
              </h2>
              <p className="text-sm text-earth-700 font-light leading-relaxed max-w-lg">
                Soothe your nervous system with offline-synthesized pure nature sound frequencies. Select a channel 
                below, plug in your headphones, and adjust your breathing to the ebb and flow.
              </p>
            </div>

            {/* List of Ambient options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {AMBIENT_SOUNDSCAPES.map((sound) => {
                const SoundIcon = soundIconMap[sound.icon] || Wind;
                const isPlaying = playingId === sound.id;

                return (
                  <div
                    id={`ambient-selector-${sound.id}`}
                    key={sound.id}
                    onClick={() => handlePlaySound(sound.id)}
                    className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center justify-between group ${
                      isPlaying
                        ? 'bg-earth-850 text-cream-50 border-earth-850 shadow-md scale-[1.01]'
                        : 'bg-cream-50 border-cream-205/60 text-earth-900 hover:border-earth-300'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-full transition-colors ${
                        isPlaying ? 'bg-earth-700 text-earth-200' : 'bg-cream-100 text-earth-600'
                      }`}>
                        <SoundIcon className={`w-5 h-5 ${isPlaying ? 'animate-pulse' : ''}`} />
                      </div>
                      <div>
                        <h4 className="font-serif text-base font-light">{sound.title}</h4>
                        <p className={`text-[10px] font-light leading-snug line-clamp-1 max-w-[120px] ${isPlaying ? 'text-cream-200/80' : 'text-earth-500'}`}>
                          {sound.description}
                        </p>
                      </div>
                    </div>

                    <button
                      id={`play-trigger-${sound.id}`}
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                        isPlaying 
                          ? 'bg-cream-50 text-earth-900' 
                          : 'bg-earth-50 text-earth-800 hover:bg-earth-100'
                      }`}
                      aria-label={isPlaying ? "Stop" : "Play"}
                    >
                      {isPlaying ? <Square className="w-3 h-3 fill-earth-900" /> : <Play className="w-3.5 h-3.5 fill-earth-800 pl-0.5" />}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Central Controls Bar (Volume & Sleep Timer) */}
            <div className="p-6 rounded-2xl bg-cream-50 border border-cream-205/60 space-y-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                
                {/* Master Volume Controller */}
                <div className="flex items-center gap-3 w-full sm:w-1/2">
                  <button
                    id="master-volume-mute"
                    onClick={() => setIsMuted(!isMuted)}
                    className="text-earth-600 hover:text-earth-900 transition-colors cursor-pointer focus:outline-hidden"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                  <input
                    id="master-volume-slider"
                    type="range"
                    min="0"
                    max="1.0"
                    step="0.05"
                    value={volume}
                    onChange={(e) => {
                      setVolume(parseFloat(e.target.value));
                      setIsMuted(false);
                    }}
                    className="w-full accent-earth-600 bg-cream-200 h-1 rounded-sm appearance-none cursor-pointer focus:outline-hidden"
                  />
                  <span className="text-[10px] font-mono text-earth-500 w-8 text-right">
                    {isMuted ? 'MUTE' : `${Math.round(volume * 100)}%`}
                  </span>
                </div>

                {/* Sleep Timers */}
                <div className="flex items-center gap-2 justify-end w-full sm:w-1/2">
                  <Timer className="w-4 h-4 text-earth-500" />
                  <span className="text-[10px] font-mono text-earth-605 tracking-wider uppercase mr-2">SLEEP:</span>
                  {[5, 15, 30].map((t) => (
                    <button
                      id={`timer-option-${t}`}
                      key={t}
                      onClick={() => setActiveTimer(activeTimer === t ? null : t)}
                      className={`px-3 py-1.5 rounded-md text-[10px] font-mono tracking-widest uppercase transition-all cursor-pointer ${
                        activeTimer === t 
                          ? 'bg-earth-700 text-cream-50 font-bold' 
                          : 'bg-cream-100 hover:bg-cream-200 text-earth-700'
                      }`}
                    >
                      {t}m
                    </button>
                  ))}
                </div>
              </div>

              {/* Live sleep status banner */}
              {timerRemaining !== null && (
                <div className="flex items-center justify-between p-3 rounded-lg bg-earth-50 text-earth-800 text-xs font-mono">
                  <span className="flex items-center gap-1.5 animate-pulse">
                    <span className="w-1.5 h-1.5 bg-earth-400 rounded-full inline-block" />
                    AUTOSHUTOFF ACTIVE
                  </span>
                  <span>COUNTING DOWN: {formatTimer(timerRemaining)}</span>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Dynamic Coherence Respiratory Guide */}
          <div className="lg:col-span-6 flex items-center justify-center relative min-h-[420px] lg:min-h-0">
            <div className="w-full max-w-sm rounded-[32px] bg-cream-50 border border-cream-205 p-8 flex flex-col items-center justify-between text-center relative z-10 shadow-lg min-h-[460px]">
              
              <div className="space-y-2">
                <span className="text-[9px] tracking-[0.25em] font-mono text-earth-500 uppercase block">
                  // COHERENCE EXERCISE
                </span>
                <h3 className="font-serif text-2xl text-earth-900 font-light">Coherence Breathing</h3>
                <p className="text-[11px] text-earth-600 font-light px-4 leading-relaxed">
                  Inhale and exhale in resonance with the expanding light circle to harmonize heart rate variability 
                  and still your active nerves.
                </p>
              </div>

              {/* Interactive Breathing Area */}
              <div className="my-8 relative w-48 h-48 flex items-center justify-center">
                
                {/* Background breathing guide loops */}
                <AnimatePresence>
                  {breathingActive && (
                    <motion.div
                      key={breathState}
                      initial={{ scale: breathState === 'Inhale' ? 0.6 : 1.7, opacity: 0.1 }}
                      animate={{ 
                        scale: breathState === 'Inhale' ? 1.7 : breathState === 'Retain' ? 1.7 : 0.6, 
                        opacity: [0.1, 0.45, 0.1] 
                      }}
                      exit={{ opacity: 0 }}
                      transition={{ 
                        duration: breathState === 'Retain' ? 1.0 : 5.5, 
                        ease: 'easeInOut' 
                      }}
                      className="absolute inset-0 rounded-full bg-earth-300/30 border border-earth-300"
                    />
                  )}
                </AnimatePresence>

                {/* Main animated orb */}
                <motion.div
                  id="breathing-ring-ball"
                  animate={{
                    scale: !breathingActive 
                      ? 1.0 
                      : breathState === 'Inhale' 
                      ? 1.6 
                      : breathState === 'Retain' 
                      ? 1.6 
                      : 0.7,
                    backgroundColor: !breathingActive 
                      ? '#EEDECC' 
                      : breathState === 'Inhale' 
                      ? '#6B9173' 
                      : breathState === 'Retain' 
                      ? '#4B7354' 
                      : '#CEB59E'
                  }}
                  transition={{ 
                    duration: !breathingActive ? 1.0 : breathState === 'Retain' ? 1.0 : 5.5, 
                    ease: 'easeInOut' 
                  }}
                  className="w-28 h-28 rounded-full flex flex-col items-center justify-center z-10 shadow-inner"
                >
                  <span className="text-xs font-mono tracking-widest uppercase font-medium text-cream-50">
                    {breathingActive ? breathState : 'READY'}
                  </span>
                </motion.div>
                
                {/* Outer fixed ring boundary */}
                <div className="absolute inset-2 rounded-full border border-dashed border-earth-200 pointer-events-none" />
              </div>

              {/* Instructions and trigger */}
              <div className="space-y-5 w-full">
                {breathingActive ? (
                  <div className="text-xs font-mono text-earth-700 flex justify-between px-6 bg-earth-50 py-2.5 rounded-xl">
                    <span>CYCLES OF PRESENCE:</span>
                    <span className="font-bold text-earth-900 pr-1">{breathCount}</span>
                  </div>
                ) : (
                  <p className="text-xs italic text-earth-500 font-light">
                    "Breath is the bridge that aligns your mind with your body."
                  </p>
                )}

                <button
                  id="breathe-session-toggle"
                  onClick={() => setBreathingActive(!breathingActive)}
                  className={`w-full py-3.5 rounded-full text-xs tracking-widest uppercase font-sans font-medium transition-all duration-300 cursor-pointer shadow-sm ${
                    breathingActive 
                      ? 'bg-earth-800 hover:bg-earth-900 text-cream-50' 
                      : 'bg-earth-100 hover:bg-earth-200 text-earth-800'
                  }`}
                >
                  {breathingActive ? 'Suspend Breathing Guide' : 'Commence Breathing Guide'}
                </button>
              </div>

            </div>
            
            {/* Subtle organic green background blur behind card */}
            <div className="absolute w-72 h-72 rounded-full bg-earth-200/20 filter blur-3xl -z-10 pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
  );
}

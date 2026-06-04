/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from 'react';
import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Volume2, VolumeX, ArrowDown, Sparkles, Wind } from 'lucide-react';

export default function Hero() {
  const [videoMuted, setVideoMuted] = useState(true);
  const [windSpeed, setWindSpeed] = useState(4.0);
  const [mossReaction, setMossReaction] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Handle subtle mouse coordinates parallax in the ambient video container
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    setMossReaction({ x: x * 35, y: y * 35 });
  };

  const handleMouseLeave = () => {
    setMossReaction({ x: 0, y: 0 });
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setVideoMuted(videoRef.current.muted);
    }
  };

  return (
    <section
      id="hero-section"
      className="min-h-screen bg-cream-50 pt-20 flex flex-col md:flex-row items-stretch overflow-hidden font-sans border-b border-cream-200"
    >
      {/* Left Column: Typographic Editorial Showcase */}
      <div 
        id="hero-editorial"
        className="w-full md:w-1/2 flex flex-col justify-between p-8 md:p-16 lg:p-24 bg-cream-50 relative z-10"
      >
        <div /> {/* Spacer */}

        <div className="my-auto space-y-10">
          <motion.div
            id="hero-tagline-badge"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-earth-50 border border-earth-100 text-earth-800 text-[10px] tracking-[0.2em] font-mono uppercase"
          >
            <Sparkles className="w-3 h-3 text-earth-500 animate-pulse" />
            AN INVITATION TO STILLNESS
          </motion.div>

          <motion.h1
            id="hero-editorial-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="font-serif text-[4.2rem] sm:text-[5.5rem] lg:text-[112px] leading-[0.85] tracking-tighter text-earth-900 font-light"
          >
            The art<br />
            of <span className="italic">pause.</span>
          </motion.h1>

          <motion.p
            id="hero-editorial-desc"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.6 }}
            className="text-xs sm:text-sm text-earth-800 font-light max-w-sm leading-relaxed tracking-wide opacity-90"
          >
            A curation of textures, sounds, and spaces designed for the slow observer. Embrace the quiet weight of existence and step away from fast noise.
          </motion.p>

          <motion.div
            id="hero-editorial-ctas"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.8 }}
            className="flex items-center gap-6 pt-2"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-[1px] bg-earth-900"></div>
              <span className="text-[10px] tracking-[0.2em] uppercase font-mono text-earth-900">Est. MMXXIV</span>
            </div>

            <a
              id="hero-cta-stories"
              href="#stories"
              className="px-6 py-3 border border-earth-900 hover:bg-earth-900 hover:text-cream-50 rounded-full font-medium tracking-widest text-[10px] uppercase transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer ml-4"
            >
              Explore
            </a>
          </motion.div>
        </div>

        {/* Hero Footer Scroll Cue */}
        <motion.div
          id="hero-editorial-footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 1.2, delay: 1 }}
          className="flex justify-between items-center text-[10px] tracking-widest uppercase font-mono text-earth-600 mt-12 md:mt-0"
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-ping" />
            <span>EST. 2026 // SLOW PACE</span>
          </div>
          <a href="#philosophy" className="hover:text-earth-900 transition-colors flex items-center gap-1.5 group">
            SCROLL TO COMMENCE
            <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-1 transition-transform" />
          </a>
        </motion.div>
      </div>

      {/* Right Column: Split Screen Background Video of Wind & Grassy Meadows */}
      <div
        id="hero-atmospheric"
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="w-full md:w-1/2 relative min-h-[400px] md:min-h-0 bg-earth-900 flex items-center justify-center overflow-hidden"
      >
        {/* Cinematic Backdrop Video of grass blowing in the wind */}
        <motion.div
          id="hero-video-wrapper"
          className="absolute inset-0 w-full h-full scale-105"
          animate={{
            x: mossReaction.x,
            y: mossReaction.y,
          }}
          transition={{ type: 'spring', stiffness: 40, damping: 20 }}
        >
          <video
            id="hero-backdoor-video"
            ref={videoRef}
            src="https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c054273b185175582f6eef95393114d5&profile_id=165&oauth2_token_id=57447761"
            className="w-full h-full object-cover opacity-75"
            autoPlay
            loop
            muted={videoMuted}
            playsInline
          />
          <div className="absolute inset-0 bg-gradient-to-t from-earth-900/40 via-transparent to-earth-900/10 pointer-events-none" />
          <div className="absolute inset-0 bg-earth-800/10 mix-blend-overlay pointer-events-none" />
        </motion.div>

        {/* Ambient overlay / Interactive Wind Controller widget */}
        <div className="absolute top-6 right-6 z-20 flex flex-col gap-2">
          {/* Mute toggle button */}
          <button
            id="hero-video-volume-toggle"
            onClick={toggleMute}
            className="w-10 h-10 rounded-full bg-cream-50/15 hover:bg-cream-50/25 backdrop-blur-md text-cream-50 border border-cream-200/10 flex items-center justify-center transition-all cursor-pointer focus:outline-hidden"
            title={videoMuted ? 'Unmute atmosphere' : 'Mute atmosphere'}
          >
            {videoMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 animate-bounce" />}
          </button>
        </div>

        {/* Interactive Grass/Wind Sway Overlay (Custom Canvas visual overlay) */}
        <div className="absolute inset-x-0 bottom-0 p-8 z-20 bg-gradient-to-t from-earth-900 via-earth-900/50 to-transparent flex flex-col justify-end text-cream-50 select-none">
          <div className="max-w-xs space-y-3">
            <span className="text-[10px] tracking-widest font-mono text-earth-300">INTERACTIVE WIND INTENSITY</span>
            <div className="flex items-center gap-4">
              <Wind className="w-5 h-5 text-earth-300 animate-pulse" />
              <input
                id="hero-wind-slider"
                type="range"
                min="0.5"
                max="10.0"
                step="0.5"
                value={windSpeed}
                onChange={(e) => setWindSpeed(parseFloat(e.target.value))}
                className="w-full accent-earth-300 bg-earth-800 h-1 rounded-lg cursor-ew-resize appearance-none focus:outline-hidden"
              />
              <span className="text-xs font-mono text-earth-200 w-8 text-right">{windSpeed.toFixed(1)}m/s</span>
            </div>
            <p className="text-[11px] text-earth-200/80 leading-relaxed font-sans font-light">
              Fine-tune the ambient anemometer. The swaying animations and background rhythms of our sections 
              dynamically adjust to your pacing.
            </p>
          </div>
        </div>

        {/* Aesthetic Coordinate overlay */}
        <div className="absolute top-6 left-6 z-20 text-[9px] font-mono text-cream-200/50 tracking-widest uppercase">
          [ 45.4215° N, 75.6972° W ]
        </div>
      </div>
    </section>
  );
}

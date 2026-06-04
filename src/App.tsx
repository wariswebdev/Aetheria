/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandPhilosophy from './components/BrandPhilosophy';
import StoryGallery from './components/StoryGallery';
import SoundscapePlayer from './components/SoundscapePlayer';
import InteractiveZen from './components/InteractiveZen';
import AetheriaAtelier from './components/AetheriaAtelier';
import Footer from './components/Footer';
import { Sparkles, Wind } from 'lucide-react';

export default function App() {
  const [loading, setLoading] = useState(true);

  // Auto-dismiss gorgeous entry cinematic transition after 2 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div id="aetheria-root-wrapper" className="bg-cream-50 font-sans text-earth-900 selection:bg-earth-100 selection:text-earth-800 antialiased min-h-screen">
      
      {/* Editorial Entrance Transition Screen */}
      <AnimatePresence>
        {loading && (
          <motion.div
            id="aetheria-loading-splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[100] bg-cream-50 flex flex-col items-center justify-center text-center p-6 select-none"
          >
            <div className="space-y-6 max-w-sm">
              <motion.div
                id="splash-logo-container"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
                className="w-12 h-12 rounded-full border border-earth-300 flex items-center justify-center mx-auto"
              >
                <Wind className="w-5 h-5 text-earth-600" />
              </motion.div>

              <div className="space-y-2">
                <h1 className="font-serif text-3xl md:text-4.5xl tracking-[0.25em] uppercase font-light text-earth-900">
                  Aetheria
                </h1>
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-earth-500">
                  // ENTER SILENCE //
                </p>
              </div>

              <div className="w-16 h-[1px] bg-earth-200 mx-auto" />
              
              <p className="text-xs italic font-serif text-earth-700 font-light">
                “Allow yourself the quiet luxury of sitting with your own breath.”
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Page Content */}
      <div id="main-content-layout" className={`${loading ? 'pointer-events-none opacity-0 select-none' : 'opacity-100 transition-opacity duration-[1200ms]'}`}>
        {/* Floating Header Navigation */}
        <Navbar />

        {/* Split Screen Atmospheric Cover & Caption */}
        <Hero />

        {/* Philosophy Core Pillars */}
        <BrandPhilosophy />

        {/* Curated Prosy Stories Showcase */}
        <StoryGallery />

        {/* Sounds Synthesis and Breath Oscillator Desk */}
        <SoundscapePlayer />

        {/* Interactive Zen Gravel & Geologic Sandbox */}
        <InteractiveZen />

        {/* Luxury Artifact Curation (Atelier Goods) */}
        <AetheriaAtelier />

        {/* Spacious, Grid-Aligned Footer */}
        <Footer />
      </div>
    </div>
  );
}


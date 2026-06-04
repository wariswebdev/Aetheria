/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from 'react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Sparkles, Send, Check } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() === '') return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  return (
    <footer
      id="aetheria-footer"
      className="bg-cream-100 py-20 md:py-28 border-t border-cream-205 relative overflow-hidden font-sans text-earth-800"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 pb-16 border-b border-cream-250 border-cream-300">
          
          {/* Logo Brand Paragraph Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <span className="font-serif text-2xl tracking-widest uppercase text-earth-900">
                Aetheria
              </span>
            </div>
            
            <p className="text-xs md:text-sm text-earth-700 leading-relaxed font-light">
              Aetheria is an experimental space made to champion slow rhythms, intentional interiors, and sylvan 
              mindfulness. By introducing small, deliberate pauses, we align our attention with nature’s slow pacing.
            </p>

            <div className="text-[10px] font-mono tracking-widest text-earth-500">
              © {new Date().getFullYear()} AETHERIA. ALL RITUALS SECURED.
            </div>
          </div>

          {/* Directory anchors */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <span className="text-[10px] tracking-widest font-mono text-earth-500 uppercase block">
                // DIRECTORY
              </span>
              <ul className="space-y-2.5 text-xs font-light text-earth-700">
                <li>
                  <a href="#philosophy" className="hover:text-earth-900 transition-colors">Philosophy</a>
                </li>
                <li>
                  <a href="#stories" className="hover:text-earth-900 transition-colors">Curated Stories</a>
                </li>
                <li>
                  <a href="#sounds" className="hover:text-earth-900 transition-colors">Ambient Soundscapes</a>
                </li>
                <li>
                  <a href="#zen" className="hover:text-earth-900 transition-colors">Zen Sandbox</a>
                </li>
                <li>
                  <a href="#atelier" className="hover:text-earth-900 transition-colors">Atelier Goods</a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <span className="text-[10px] tracking-widest font-mono text-earth-500 uppercase block">
                // ETHOS
              </span>
              <ul className="space-y-2.5 text-xs font-light text-earth-700">
                <li>
                  <a href="#" className="hover:text-earth-900 transition-colors">Flax Transparency</a>
                </li>
                <li>
                  <a href="#" className="hover:text-earth-900 transition-colors">Solstice Journals</a>
                </li>
                <li>
                  <a href="#" className="hover:text-earth-900 transition-colors">Stoneware Casting</a>
                </li>
                <li>
                  <a href="#" className="hover:text-earth-900 transition-colors">Anemometer API</a>
                </li>
              </ul>
            </div>
          </div>

          {/* Seasonal Newsletter Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-2">
              <span className="text-[10px] tracking-widest font-mono text-earth-500 uppercase block">
                // SOLSTICE CHRONICLES
              </span>
              <h4 className="font-serif text-lg font-light text-earth-900">Sign up for seasonal letters.</h4>
              <p className="text-xs text-earth-750 font-light leading-relaxed">
                We despise inbox clutter. We write only four times a year—at the alignment of each equinox and 
                solstice. These contain essays on silence, craft specs, and new audio syntheses.
              </p>
            </div>

            {/* Newsletter input form */}
            <form onSubmit={handleSubscribe} className="space-y-3 relative">
              <div className="flex gap-2">
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="Enter your email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-full bg-cream-50 hover:bg-cream-100/30 border border-cream-300 text-xs text-earth-900 placeholder:text-earth-408 focus:outline-hidden focus:ring-1 focus:ring-earth-400 font-sans"
                />
                <button
                  id="newsletter-submit"
                  type="submit"
                  className="px-5 rounded-full bg-earth-800 hover:bg-earth-900 text-cream-50 text-[10px] tracking-widest uppercase font-mono font-medium transition-colors flex items-center justify-center cursor-pointer"
                  title="Subscribe"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>

              <AnimatePresence>
                {subscribed && (
                  <motion.div
                    id="subscribe-confirmation"
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="absolute inset-x-0 -bottom-10 flex items-center gap-2 p-2.5 rounded-lg bg-emerald-50 border border-emerald-100 text-emerald-800 text-[10px]"
                  >
                    <Check className="w-3.5 h-3.5 shrink-0" />
                    <span>Atheled successfully. We will write to you at the Summer Solstice.</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>

        </div>

        {/* Footnote branding tags */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-[10px] tracking-widest font-mono text-earth-500">
          <div>
            COPERNICAN LATITUDE // 45.4215° N // PACIFIC CALM
          </div>
          <div>
            CRADLED IN COGNITION // BACKEND SYNTHESIS ACTIVE
          </div>
        </div>

      </div>
    </footer>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, ShieldAlert, Heart, Calendar } from 'lucide-react';

interface Pillar {
  id: string;
  name: string;
  jpName: string; // Adds a subtle aesthetic/minimalist vibe
  description: string;
  extendedQuote: string;
  author: string;
  accentIcon: any;
}

const PILLARS: Pillar[] = [
  {
    id: 'stillness',
    name: 'Stillness // Seijaku',
    jpName: '静寂',
    description: 'The conscious filtering of digital static. Presorving mental margins as sacred space in an age that commoditizes absolute attention.',
    extendedQuote: '“I find its of immense value to simply sit alone in a room. To be quiet, to allow the thoughts to settle back into their deep bed, like sand in clear moving river water.”',
    author: 'Sylvan Journals, Vol 2',
    accentIcon: Eye
  },
  {
    id: 'tactility',
    name: 'Tactility // Shokkaku',
    jpName: '触覚',
    description: 'Reclaiming physical textures—the roughness of unfired clay, the grain of raw wood, the loose breathability of woven stone-washed flax.',
    extendedQuote: '“We are losing our grasp on physical things. When we touch raw fibers, we trigger an ancient sensory loop that whispers safety to the nervous system.”',
    author: 'Pallasmaa, The Eyes of the Skin',
    accentIcon: Heart
  },
  {
    id: 'patience',
    name: 'Patience // Yoyu',
    jpName: '余裕',
    description: 'Resisting immediate responses. Nurturing rituals that cannot be optimized: slow sourdough bakes, complex loose teas, and long handbooks.',
    extendedQuote: '“Nature never hurries, yet her entire work is completed without delay. Settle yourself into her speed, and you are immediately restored to balance.”',
    author: 'Lao Tzu',
    accentIcon: Calendar
  }
];

export default function BrandPhilosophy() {
  const [activePillar, setActivePillar] = useState<string | null>(null);

  return (
    <section
      id="philosophy"
      className="py-24 md:py-36 bg-cream-100 relative overflow-hidden"
    >
      {/* Decorative ambient background line and labels */}
      <div className="absolute top-0 left-1/2 w-px h-24 bg-gradient-to-b from-earth-200 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left Column: Heading and intro */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-[10px] tracking-[0.25em] font-mono text-earth-500 uppercase block">
              // PILLARS OF LIFE
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-earth-900 leading-tight">
              Quiet resistance to a hurried world.
            </h2>
            <p className="text-sm md:text-base text-earth-700 font-light leading-relaxed max-w-md">
              Aetheria is built on three simple principles. In choosing slow, we do not reject modernity, we 
              choose to refine what matters most. By cultivating stillness, honoring rustic materials, and giving 
              ourselves the luxury of time, we find the real rhythm of presence.
            </p>
            
            <div className="pt-8 border-t border-cream-300 max-w-sm hidden lg:block">
              <span className="text-[10px] font-mono text-earth-400 uppercase tracking-widest block mb-1">
                CURRENT RHYTHMS
              </span>
              <p className="text-xs text-earth-600 font-light italic leading-relaxed">
                "Modern life demands of us a constant, exhausting acceleration. We ask: What changes when you 
                deliberately choose slow?"
              </p>
            </div>
          </div>

          {/* Right Column: Three pillars interactive columns */}
          <div className="lg:col-span-7 space-y-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.accentIcon;
              const isActive = activePillar === pillar.id;

              return (
                <div
                  id={`pillar-element-${pillar.id}`}
                  key={pillar.id}
                  onClick={() => setActivePillar(isActive ? null : pillar.id)}
                  onMouseEnter={() => setActivePillar(pillar.id)}
                  onMouseLeave={() => setActivePillar(null)}
                  className={`p-8 md:p-10 rounded-2xl border transition-all duration-500 cursor-pointer ${
                    isActive
                      ? 'bg-earth-800 border-earth-700 text-cream-50 shadow-xl scale-[1.01]'
                      : 'bg-cream-50 border-cream-205/80 text-earth-900 hover:border-earth-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <span className={`text-[10px] font-mono tracking-widest uppercase ${isActive ? 'text-earth-300' : 'text-earth-400'}`}>
                          {pillar.jpName}
                        </span>
                        <span className={`w-1 h-1 rounded-full ${isActive ? 'bg-earth-300' : 'bg-earth-400'}`} />
                        <h3 className="font-serif text-xl md:text-2xl font-light">
                          {pillar.name}
                        </h3>
                      </div>
                      
                      <p className={`text-sm font-light leading-relaxed max-w-lg ${isActive ? 'text-cream-100/90' : 'text-earth-700'}`}>
                        {pillar.description}
                      </p>
                    </div>

                    <div className={`p-3 rounded-full ${isActive ? 'bg-earth-700 text-earth-200' : 'bg-earth-50 text-earth-500'} transition-colors`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Expandable philosophy quotes inside the active container */}
                  <div
                    className={`overflow-hidden transition-all duration-700 ${
                      isActive ? 'max-h-40 opacity-100 mt-6 pt-6 border-t border-earth-700' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="text-xs md:text-sm italic font-serif font-light text-cream-200 leading-relaxed">
                      {pillar.extendedQuote}
                    </p>
                    <span className="text-[10px] font-mono tracking-widest uppercase text-earth-300 mt-2 block pl-4">
                      — {pillar.author}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

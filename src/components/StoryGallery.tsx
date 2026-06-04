/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from 'react';
import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CURATED_STORIES } from '../data/aetheriaData';
import { Story } from '../types';
import { ArrowLeft, ArrowRight, BookOpen, Clock, X, Heart } from 'lucide-react';

export default function StoryGallery() {
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [likedStories, setLikedStories] = useState<{ [key: string]: boolean }>({});
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedStories((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const [showSubmissionFeedback, setShowSubmissionFeedback] = useState(false);

  return (
    <section
      id="stories"
      className="py-24 md:py-36 bg-cream-50 overflow-hidden border-b border-cream-200"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <span className="text-[10px] tracking-[0.25em] font-mono text-earth-500 uppercase block">
              // CHRONICLES OF CALM
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-earth-900 leading-tight">
              Curated Stories
            </h2>
            <p className="text-sm md:text-base text-earth-700 font-light max-w-lg leading-relaxed">
              Quiet prose written specifically to decelerate your thinking. Sit back, take a breath, and 
              read about slow mornings, natural spaces, and living with attention.
            </p>
          </div>

          {/* Scrolling controller buttons */}
          <div className="flex items-center gap-4">
            <button
              id="scroll-button-left"
              onClick={() => scroll('left')}
              className="w-12 h-12 rounded-full border border-earth-200 bg-cream-50 hover:bg-earth-100/40 text-earth-700 flex items-center justify-center transition-all cursor-pointer focus:outline-hidden"
              aria-label="Scroll left"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              id="scroll-button-right"
              onClick={() => scroll('right')}
              className="w-12 h-12 rounded-full border border-earth-200 bg-cream-50 hover:bg-earth-100/40 text-earth-700 flex items-center justify-center transition-all cursor-pointer focus:outline-hidden"
              aria-label="Scroll right"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll wrapper */}
      <div className="relative">
        <div
          id="stories-scroll-container"
          ref={scrollContainerRef}
          className="flex gap-8 overflow-x-auto scroll-smooth no-scrollbar px-6 md:px-12 lg:pl-[max(3rem,calc((100vw-80rem)/2))] lg:pr-12 pb-12 cursor-grab active:cursor-grabbing"
          style={{ snapType: 'x mandatory' }}
        >
          {CURATED_STORIES.map((story) => (
            <motion.div
              id={`story-card-${story.id}`}
              key={story.id}
              onClick={() => setSelectedStory(story)}
              className="w-[305px] sm:w-[380px] shrink-0 bg-cream-100 border border-cream-205/70 rounded-2xl p-4 md:p-6 snap-start hover:shadow-lg hover:border-earth-200/50 transition-all duration-550 flex flex-col justify-between group cursor-pointer"
              whileHover={{ y: -6 }}
            >
              <div className="space-y-4">
                {/* Image Cover */}
                <div className="w-full h-[220px] md:h-[260px] rounded-xl overflow-hidden bg-earth-100 relative">
                  <img
                    id={`story-img-${story.id}`}
                    src={story.image}
                    alt={story.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Subtle category badge on top */}
                  <span className="absolute top-4 left-4 inline-block bg-cream-50/80 backdrop-blur-md px-3 py-1.5 rounded-full text-[9px] tracking-wider font-mono text-earth-800 uppercase">
                    {story.category}
                  </span>
                  
                  {/* Floating heart icon to save recipe/story */}
                  <button
                    id={`story-like-${story.id}`}
                    onClick={(e) => toggleLike(story.id, e)}
                    className="absolute top-4 right-4 w-8 h-8 rounded-full bg-cream-50/70 hover:bg-cream-50 backdrop-blur-md flex items-center justify-center text-earth-800 transition-all cursor-pointer focus:outline-hidden"
                  >
                    <Heart className={`w-4 h-4 ${likedStories[story.id] ? 'fill-rose-500 text-rose-500' : 'text-earth-600'}`} />
                  </button>
                </div>

                <div className="space-y-2 pt-2">
                  <div className="flex items-center gap-3 text-[10px] font-mono text-earth-500">
                    <span>{story.date}</span>
                    <span className="w-1 h-1 rounded-full bg-earth-300" />
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {story.readTime}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl md:text-2xl text-earth-900 group-hover:text-earth-750 transition-colors leading-tight font-light">
                    {story.title}
                  </h3>

                  <p className="text-xs text-earth-700 font-light leading-relaxed line-clamp-3 pt-1">
                    {story.excerpt}
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-cream-201/50 flex items-center justify-between mt-6">
                <span className="text-xs font-medium tracking-widest text-earth-800 uppercase flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                  Read Essay
                  <BookOpen className="w-3.5 h-3.5 text-earth-500" />
                </span>
              </div>
            </motion.div>
          ))}
          
          {/* Aesthetic Ending Card to prompt the writer community */}
          <div className="w-[300px] shrink-0 bg-earth-100 rounded-2xl p-8 border border-earth-200/50 flex flex-col justify-between text-earth-800 snap-start">
            <div className="space-y-4">
              <span className="text-[9px] font-mono tracking-widest uppercase text-earth-500 block">// COMMUNITY JOURNAL</span>
              <h4 className="font-serif text-2xl text-earth-900 font-light leading-snug">Become an Aetheria Chronicles contributor.</h4>
              <p className="text-xs text-earth-700 font-light leading-relaxed">
                Do you write about quiet tea sessions, minimalist architectures, forest bathing journals, or material textiles? We would love to amplify your slow voice.
              </p>
            </div>
            {showSubmissionFeedback ? (
              <motion.div 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 p-4 rounded-xl bg-earth-50 text-[11px] text-earth-900 border border-earth-200/60 font-light leading-relaxed space-y-2 text-center"
              >
                <p className="font-mono text-[9px] uppercase tracking-wider text-[#5A6B5A] font-bold">✓ SUBMISSIONS OPEN</p>
                <p>We appreciate your slow voice. Drop your drafts to <span className="font-mono select-all font-medium">submissions@aetheria.com</span></p>
                <button 
                  onClick={() => setShowSubmissionFeedback(false)}
                  className="text-[9px] uppercase tracking-widest text-earth-500 hover:text-earth-800 underline mt-1 block w-full text-center cursor-pointer"
                >
                  Close
                </button>
              </motion.div>
            ) : (
              <button
                id="submission-btn"
                onClick={() => setShowSubmissionFeedback(true)}
                className="w-full py-3.5 rounded-full border border-earth-605 text-[10px] tracking-widest uppercase hover:bg-earth-900 hover:text-cream-50 transition-all cursor-pointer font-medium mt-12"
              >
                Submit Essay
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Reader Modal desk */}
      <AnimatePresence>
        {selectedStory && (
          <div
            id="reader-desk-overlay"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-earth-900/40 backdrop-blur-md"
            onClick={() => setSelectedStory(null)}
          >
            <motion.div
              id="reader-desk-card"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-3xl bg-cream-50 rounded-3xl border border-cream-205 shadow-2xl overflow-hidden max-h-[85vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header Cover inside Modal */}
              <div className="w-full h-[240px] relative">
                <img
                  id="reader-cover-img"
                  src={selectedStory.image}
                  alt={selectedStory.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cream-50 to-transparent" />
                
                {/* Close Button overlay */}
                <button
                  id="reader-close-btn"
                  onClick={() => setSelectedStory(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-earth-900/60 hover:bg-earth-900/80 text-cream-50 flex items-center justify-center transition-colors cursor-pointer focus:outline-hidden"
                  aria-label="Close reader"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body Content (Scrollable text) */}
              <div id="reader-desk-text-area" className="flex-1 overflow-y-auto px-8 md:px-14 pb-14 pt-2 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-xs font-mono text-earth-500 uppercase">
                    <span>{selectedStory.category}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-earth-300" />
                    <span>{selectedStory.readTime}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-earth-300" />
                    <span>{selectedStory.date}</span>
                  </div>

                  <h3 className="font-serif text-3xl md:text-4.5xl text-earth-900 leading-tight font-extralight">
                    {selectedStory.title}
                  </h3>
                </div>

                <div className="space-y-6 text-earth-800 text-[14px] md:text-base leading-relaxed font-light select-text">
                  {selectedStory.content.map((p, idx) => (
                    <p key={idx} className="first-letter:text-3xl first-letter:font-serif first-letter:mr-2 first-letter:float-left first-letter:text-earth-700">
                      {p}
                    </p>
                  ))}
                </div>

                {/* Reader Footnote */}
                <div className="pt-10 border-t border-cream-205 flex items-center justify-between text-xs text-earth-500 font-sans">
                  <span>Author // Aetheria Editorial Staff</span>
                  <button
                    id="reader-modal-like"
                    onClick={(e) => toggleLike(selectedStory.id, e)}
                    className="flex items-center gap-1.5 text-earth-700 hover:text-earth-900 focus:outline-hidden cursor-pointer"
                  >
                    <Heart className={`w-4 h-4 ${likedStories[selectedStory.id] ? 'fill-rose-500 text-rose-500' : ''}`} />
                    {likedStories[selectedStory.id] ? 'Saved to collection' : 'Save to reading collection'}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

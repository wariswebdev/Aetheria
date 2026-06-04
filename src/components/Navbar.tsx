/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Menu, X, Wind } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Philosophy', href: '#philosophy' },
    { label: 'Curated Stories', href: '#stories' },
    { label: 'Ambient Sounds', href: '#sounds' },
    { label: 'Zen Garden', href: '#zen' },
    { label: 'Atelier', href: '#atelier' },
  ];

  return (
    <>
      <header
        id="navbar-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? 'py-4 bg-cream-100/90 backdrop-blur-md border-b border-cream-205/30 shadow-xs'
            : 'py-8 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo & Brand */}
          <a
            id="brand-logo-link"
            href="#"
            className="flex items-center gap-3 group text-earth-800 focus:outline-hidden"
          >
            <span
              id="brand-name-span"
              className="text-xs tracking-[0.3em] uppercase font-semibold italic text-earth-900 transition-colors"
            >
              Aetheria
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden md:flex items-center gap-10">
            {navItems.map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                className="font-sans text-[10px] tracking-[0.2em] uppercase text-earth-750 hover:text-earth-900 transition-colors relative group py-2"
              >
                {item.label}
                <span className="absolute bottom-1 left-0 w-0 h-[1px] bg-earth-900 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
            
            <a
              id="header-cta"
              href="#sounds"
              className="text-[10px] tracking-[0.2em] uppercase border-b border-earth-900 pb-1 text-earth-900 font-sans hover:opacity-75 transition-opacity"
            >
              Bespoke
            </a>
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            id="mobile-menu-trigger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-earth-800 p-1 hover:text-earth-900 transition-colors cursor-pointer focus:outline-hidden"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-x-0 top-0 pt-28 pb-10 px-8 bg-cream-100 border-b border-cream-200 z-40 shadow-lg flex flex-col items-center gap-6 md:hidden"
          >
            {navItems.map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-serif text-xl tracking-wide text-earth-800 hover:text-earth-900 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              id="mobile-drawer-cta"
              href="#sounds"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 px-8 py-3 rounded-full bg-earth-700 text-cream-50 text-sm tracking-widest uppercase hover:bg-earth-805 transition-colors font-sans w-full text-center"
            >
              Listen Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

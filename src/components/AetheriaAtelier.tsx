/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from 'react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ARTISAN_COLLECTION } from '../data/aetheriaData';
import { ProductItem } from '../types';
import { ShoppingBag, Star, X, Check, Eye } from 'lucide-react';

export default function AetheriaAtelier() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [detailItem, setDetailItem2] = useState<ProductItem | null>(null);
  const [cart, setCart] = useState<ProductItem[]>([]);
  const [isAddedToast, setIsAddedToast] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutSubmitted, setCheckoutSubmitted] = useState(false);

  const categories = ['All', 'Ceramic', 'Textile', 'Scent', 'Wellness'];

  const filteredItems = selectedCategory === 'All'
    ? ARTISAN_COLLECTION
    : ARTISAN_COLLECTION.filter(item => item.category === selectedCategory);

  const handleAddToCart = (item: ProductItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setCart((prev) => [...prev, item]);
    setIsAddedToast(item.name);
    setTimeout(() => {
      setIsAddedToast(null);
    }, 2500);
  };

  const removeFromCart = (idx: number) => {
    setCart((prev) => prev.filter((_, i) => i !== idx));
  };

  const totalPrice = cart.reduce((acc, item) => acc + parseFloat(item.price.replace('$', '')), 0);

  return (
    <section
      id="atelier"
      className="py-24 md:py-36 bg-cream-50 relative overflow-hidden border-b border-cream-200"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header content */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="space-y-4">
            <span className="text-[10px] tracking-[0.25em] font-mono text-earth-500 uppercase block">
              // ARTIFACTS FOR SPACE
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-earth-900 leading-tight">
              Aetheria Atelier
            </h2>
            <p className="text-sm text-earth-700 font-light max-w-lg leading-relaxed">
              Every curated object is individual, celebrating tactile irregularities. Small productions poured, 
              thrown, and woven by hands that understand silence.
            </p>
          </div>

          {/* Cart Icon & Count */}
          <div className="flex items-center gap-6">
            <div className="relative">
              <button
                id="cart-drawer-trigger"
                onClick={() => setIsCartOpen(true)}
                className="flex items-center gap-2.5 px-5 py-3 rounded-full border border-earth-900 bg-cream-50 hover:bg-earth-100/50 text-xs tracking-widest uppercase text-earth-800 transition-all cursor-pointer focus:outline-hidden"
              >
                <ShoppingBag className="w-4 h-4 text-earth-800" />
                <span>Bag ({cart.length}) {cart.length > 0 && `• $${totalPrice.toFixed(0)}`}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex items-center gap-3 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {categories.map((cat) => (
            <button
              id={`atelier-cat-btn-${cat}`}
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-sans tracking-widest uppercase transition-all duration-300 cursor-pointer focus:outline-hidden shrink-0 ${
                selectedCategory === cat
                  ? 'bg-earth-850 text-cream-50 border border-earth-850'
                  : 'bg-cream-100 hover:bg-cream-200/60 text-earth-700 border border-transparent'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredItems.map((item) => (
            <motion.div
              id={`product-item-${item.id}`}
              key={item.id}
              onClick={() => setDetailItem2(item)}
              className="group flex flex-col justify-between bg-cream-100/60 border border-cream-205/30 rounded-2xl p-4 cursor-pointer relative"
              whileHover={{ y: -4 }}
            >
              <div className="space-y-4">
                {/* Photo container */}
                <div className="w-full h-[240px] rounded-xl bg-earth-50 overflow-hidden relative">
                  <img
                    id={`product-image-${item.id}`}
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                  />
                  <div className="absolute inset-0 bg-earth-900/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="px-4 py-2 rounded-full bg-cream-50/90 backdrop-blur-md text-[10px] uppercase tracking-widest text-earth-800 font-mono shadow-sm">
                      Inspect details
                    </span>
                  </div>
                </div>

                <div className="space-y-1 pt-1">
                  <div className="flex items-center justify-between text-[10px] font-mono text-earth-500 uppercase tracking-widest">
                    <span>{item.category}</span>
                    <span className="flex items-center gap-1">
                      <Star className="w-2.5 h-2.5 text-earth-400 fill-earth-400" />
                      5.0 (LIMITED)
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-light text-earth-900 leading-tight">
                    {item.name}
                  </h3>
                  <p className="text-xs text-earth-700 font-light leading-relaxed line-clamp-2 pt-1 h-8">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Action row */}
              <div className="flex items-center justify-between pt-4 border-t border-cream-201/50 mt-4">
                <span className="font-mono text-sm text-earth-900 font-medium">
                  {item.price}
                </span>
                
                <button
                  id={`add-bag-btn-${item.id}`}
                  onClick={(e) => handleAddToCart(item, e)}
                  className="px-4 py-2 rounded-full bg-earth-800 hover:bg-earth-900 text-cream-50 text-[10px] tracking-widest uppercase font-sans transition-all cursor-pointer focus:outline-hidden"
                >
                  Acquire
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Brand visual callout within grid */}
        <div className="mt-20 p-8 md:p-14 rounded-3xl bg-earth-800 text-cream-50 grid grid-cols-1 md:grid-cols-12 gap-8 items-center border border-earth-700 shadow-xl">
          <div className="md:col-span-8 space-y-4">
            <span className="text-[10px] tracking-widest font-mono text-earth-300 uppercase block">// VOLCANIC CRAFT STONE-WASHING</span>
            <h3 className="font-serif text-3xl md:text-4.5xl font-extralight leading-tight">
              Pre-washed with organic mountain stones.
            </h3>
            <p className="text-sm text-cream-100/80 font-light leading-relaxed max-w-xl">
              We wash our linens with basalt volcanic pebbles harvested in southern cordilleras. This smooths 
              the natural rugged flax grain, imparting a touch of historic silkiness without chemical softeners.
            </p>
          </div>
          <div className="md:col-span-4 flex md:justify-end">
            <a
              id="boutique-callout-btn"
              href="#stories"
              className="px-8 py-4 rounded-full bg-cream-100 text-earth-900 font-semibold tracking-widest text-xs uppercase hover:bg-cream-50 shadow-md transition-all duration-300"
            >
              Read Linen Story
            </a>
          </div>
        </div>

      </div>

      {/* Slide-out Cart modal & Detail inspection dialogue */}
      <AnimatePresence>
        {detailItem && (
          <div
            id="product-detail-overlay"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-earth-900/40 backdrop-blur-md"
            onClick={() => setDetailItem2(null)}
          >
            <motion.div
              id="product-detail-modal"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-xl bg-cream-100 rounded-3xl border border-cream-205 shadow-2xl p-8 space-y-6 relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close btn */}
              <button
                id="product-detail-close"
                onClick={() => setDetailItem2(null)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-cream-50 border border-cream-200 text-earth-800 flex items-center justify-center cursor-pointer focus:outline-hidden"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 pt-3">
                <div className="sm:col-span-5 h-44 rounded-xl overflow-hidden bg-earth-50">
                  <img
                    id="product-detail-modal-img"
                    src={detailItem.image}
                    alt={detailItem.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="sm:col-span-7 space-y-3 flex flex-col justify-between">
                  <div>
                    <span className="text-[9px] font-mono tracking-widest uppercase text-earth-500">{detailItem.category}</span>
                    <h3 className="font-serif text-2xl font-light text-earth-900 leading-snug">{detailItem.name}</h3>
                    <p className="text-xs text-earth-650 font-mono font-medium pt-1">Price: {detailItem.price}</p>
                  </div>

                  <p className="text-xs text-earth-700 leading-relaxed font-light">
                    {detailItem.description} Handcrafted in small runs. Minor color fluctuations and organic 
                    pebble inclusions are an inherent part of the piece’s narrative.
                  </p>

                  <div className="pt-2">
                    <button
                      id="product-detail-buy-btn"
                      onClick={(e) => {
                        handleAddToCart(detailItem, e);
                        setDetailItem2(null);
                      }}
                      className="w-full py-3 rounded-full bg-earth-800 hover:bg-earth-900 text-cream-50 text-[10px] tracking-widest uppercase font-sans font-medium transition-colors cursor-pointer"
                    >
                      Acquire to Space Bag
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Slide-out Cart Drawer overlay */}
      <AnimatePresence>
        {isCartOpen && (
          <div
            id="cart-drawer-overlay"
            className="fixed inset-0 z-50 flex justify-end bg-earth-900/40 backdrop-blur-xs"
            onClick={() => { setIsCartOpen(false); setCheckoutSubmitted(false); }}
          >
            <motion.div
              id="cart-drawer-container"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-full max-w-md bg-cream-50 h-full shadow-2xl p-6 sm:p-8 flex flex-col justify-between border-l border-cream-205 select-none relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Drawer Header */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-cream-200 pb-4">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-earth-800" />
                    <h3 className="font-serif text-xl font-light text-earth-900">Your Slow-Steward Bag</h3>
                  </div>
                  <button
                    id="cart-drawer-close"
                    onClick={() => { setIsCartOpen(false); setCheckoutSubmitted(false); }}
                    className="w-8 h-8 rounded-full bg-cream-100 flex items-center justify-center text-earth-800 cursor-pointer hover:bg-cream-200"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {checkoutSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-12 px-4 text-center space-y-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#5A6B5A] text-cream-50 flex items-center justify-center mx-auto text-xl font-bold">✓</div>
                    <h4 className="font-serif text-lg">Curation Commenced</h4>
                    <p className="text-xs text-earth-700 leading-relaxed font-light">
                      We have noted your acquisitions. For true slow-living authenticity, each package is carefully hand-stamped with local organic wax and prepared in 3 business days. A solstice-paced delivery index will be sent to your email.
                    </p>
                    <button
                      onClick={() => { setCart([]); setIsCartOpen(false); setCheckoutSubmitted(false); }}
                      className="w-full py-3 rounded-full bg-earth-805 text-cream-50 text-[10px] tracking-widest uppercase font-sans mt-4 cursor-pointer"
                    >
                      Clear & Continue Observing
                    </button>
                  </motion.div>
                ) : cart.length === 0 ? (
                  <div className="py-24 text-center text-earth-500 space-y-3">
                    <p className="font-serif italic text-sm">"Your spaces remain open and unhurried."</p>
                    <p className="text-[10px] uppercase tracking-widest font-mono">No objects acquired yet.</p>
                  </div>
                ) : (
                  <div className="overflow-y-auto max-h-[50vh] space-y-4 pt-2 pr-1 divide-y divide-cream-100">
                    {cart.map((item, idx) => (
                      <div key={idx} className="flex gap-4 pt-4 first:pt-0 items-start justify-between">
                        <div className="flex gap-3">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-14 h-14 rounded-lg object-cover bg-earth-50 shrink-0"
                          />
                          <div>
                            <h4 className="font-serif text-sm font-light text-earth-900 leading-tight">{item.name}</h4>
                            <p className="text-[10px] font-mono text-earth-500 pt-0.5">{item.category} • {item.price}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => removeFromCart(idx)}
                          className="text-[10px] font-mono text-rose-600 hover:underline cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Drawer Footer */}
              {!checkoutSubmitted && cart.length > 0 && (
                <div className="border-t border-cream-205 pt-6 space-y-4">
                  <div className="flex items-center justify-between text-sm text-earth-900 font-medium">
                    <span className="font-serif font-light">Curation Subtotal</span>
                    <span className="font-mono">${totalPrice.toFixed(2)}</span>
                  </div>
                  <p className="text-[10px] text-earth-500 leading-normal font-light">
                    * Sustainable packaging and ground emissions compensation are included by default. Delivery speed honors slow logistics to respect regional carriers.
                  </p>
                  <button
                    id="checkout-trigger-btn"
                    onClick={() => setCheckoutSubmitted(true)}
                    className="w-full py-4 rounded-full bg-earth-900 hover:bg-earth-950 text-cream-50 text-[10px] tracking-[0.2em] uppercase font-sans font-medium transition-colors cursor-pointer"
                  >
                    Acquire Selected Objects
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Add To Bag Confirmation Toast */}
      <AnimatePresence>
        {isAddedToast && (
          <motion.div
            id="cart-confirmation-toast"
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-earth-900 text-cream-50 px-6 py-4 rounded-full border border-earth-700 shadow-xl flex items-center gap-3.5"
          >
            <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-cream-50">
              <Check className="w-3.5 h-3.5 font-bold" />
            </div>
            <span className="font-sans text-xs tracking-wide">
              <strong>{isAddedToast}</strong> added to curation.
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

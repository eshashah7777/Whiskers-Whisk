/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Camera, Sparkles, Heart } from 'lucide-react';
import { galleryItems } from '../data';
import { GalleryItem } from '../types';

export default function PageGallery() {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [lovedItems, setLovedItems] = useState<string[]>([]);

  const filters = ['All', 'Cats', 'Food', 'Interior', 'Moments'];

  const filteredItems = galleryItems.filter((item) => {
    if (activeFilter === 'All') return true;
    return item.category === activeFilter;
  });

  const toggleLove = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent opening lightbox
    if (lovedItems.includes(id)) {
      setLovedItems((prev) => prev.filter((item) => item !== id));
    } else {
      setLovedItems((prev) => [...prev, id]);
    }
  };

  return (
    <div className="flex flex-col gap-12 text-left relative">
      {/* Header */}
      <div className="text-center max-w-xl mx-auto flex flex-col gap-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blush-pink text-dusty-rose font-accent text-xs font-bold self-center">
          <Camera className="h-3.5 w-3.5 text-dusty-rose" />
          <span>INSTAGRAMMABLE CORNERS</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-semibold text-espresso" style={{ fontFamily: 'var(--font-heading)' }}>
          Cozy Snippets Gallery 🎀
        </h1>
        <div className="cozy-divider my-1 mx-auto max-w-[200px]"></div>
        <p className="text-sm font-body text-warm-brown">
          A glimpse into the daily, sweet aesthetic of Whiskers & Whisk. Fluffy paws, hot matcha, fluffy pancakes, and warm sunbeams.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 md:gap-3 justify-center border-b border-rose-100 pb-5">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-5 py-2 rounded-full text-xs md:text-sm font-bold font-accent cursor-pointer transition-all ${
              activeFilter === filter
                ? 'bg-cocoa-brown text-white shadow-md'
                : 'bg-white text-espresso border border-rose-100 hover:border-dusty-rose/40 hover:text-dusty-rose'
            }`}
          >
            {filter === 'All' ? 'All Snippets' : `${filter}`}
          </button>
        ))}
      </div>

      {/* Masonry-Style Pinterest Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5 space-y-5">
        {filteredItems.map((item) => {
          const isLoved = lovedItems.includes(item.id);
          return (
            <div
              key={item.id}
              onClick={() => setLightboxItem(item)}
              className="break-inside-avoid relative rounded-2xl overflow-hidden group cursor-pointer border border-rose-100 shadow-sm bg-white transition-all duration-300 hover:scale-[1.02] hover:shadow-md hover:border-rose-300/40"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.caption}
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover max-h-[450px]"
              />

              {/* Love Heart Floating Hover */}
              <button
                onClick={(e) => toggleLove(item.id, e)}
                className="absolute top-3 right-3 p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer text-dusty-rose hover:scale-110 active:scale-95"
              >
                <Heart className={`h-4.5 w-4.5 ${isLoved ? 'fill-rose-500 text-rose-500' : 'text-dusty-rose'}`} />
              </button>

              {/* Caption Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                <div className="w-full flex justify-between items-end">
                  <div className="text-left">
                    <span className="text-[9px] font-accent text-rose-200 font-bold uppercase tracking-widest bg-rose-500/35 px-2 py-0.5 rounded-full">
                      {item.category}
                    </span>
                    <p className="text-xs font-body text-white font-medium mt-1.5 leading-relaxed">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 bg-espresso/90 backdrop-blur-sm z-50 flex items-center justify-center p-4 cursor-zoom-out animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()} // Prevent closing
            className="bg-white rounded-3xl overflow-hidden max-w-3xl w-full border border-rose-100/10 shadow-2xl relative flex flex-col md:flex-row cursor-default animate-scale-up"
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-espresso/30 text-white hover:bg-espresso/50 cursor-pointer z-10 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Image Pane */}
            <div className="md:w-[60%] bg-espresso flex items-center justify-center">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.caption}
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain max-h-[80vh] md:max-h-[600px]"
              />
            </div>

            {/* Description Pane */}
            <div className="md:w-[40%] p-8 flex flex-col justify-between text-left gap-6 bg-warm-cream">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-accent text-dusty-rose font-bold uppercase tracking-wider bg-blush-pink border border-rose-100 px-3 py-1 rounded-full">
                    Category: {lightboxItem.category}
                  </span>
                  <Sparkles className="h-4 w-4 text-dusty-rose animate-pulse" />
                </div>
                
                <h3 className="font-heading text-3xl font-bold text-espresso leading-tight">
                  Café Vignette
                </h3>
                <div className="cozy-divider max-w-[150px]"></div>
                
                <p className="text-sm font-body text-warm-brown leading-relaxed">
                  {lightboxItem.caption}
                </p>
              </div>

              <div className="flex justify-between items-center border-t border-rose-100/60 pt-4 mt-4">
                <span className="text-[11px] font-accent text-warm-brown">
                  Captured at Whiskers & Whisk
                </span>
                <button
                  onClick={(e) => toggleLove(lightboxItem.id, e)}
                  className="flex items-center gap-1.5 text-xs font-accent text-dusty-rose hover:scale-105 active:scale-95 transition-transform cursor-pointer font-bold"
                >
                  <Heart className={`h-4.5 w-4.5 ${lovedItems.includes(lightboxItem.id) ? 'fill-rose-500 text-rose-500' : 'text-dusty-rose'}`} />
                  <span>{lovedItems.includes(lightboxItem.id) ? 'Saved' : 'Like'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

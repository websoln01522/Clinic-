/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Eye, X, Image as ImageIcon } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';
import { GalleryImage } from '../types';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [lightboxImage, setLightboxImage] = useState<GalleryImage | null>(null);

  const filterTabs = [
    { id: 'all', name: 'All Spaces' },
    { id: 'reception', name: 'Reception & Lounge' },
    { id: 'interior', name: 'Treatment Rooms' },
    { id: 'equipment', name: 'Advanced Equipment' },
    { id: 'patient', name: 'Our Patients' }
  ];

  const filteredItems = activeFilter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <section id="gallery" className="py-20 bg-brand-50/20 border-y border-brand-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-brand-650 uppercase tracking-widest block mb-2">
            Inside the Sanctuary
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Auroma Clinic Tour & Equipment
          </h2>
          <p className="text-slate-655 mt-3 text-sm sm:text-base">
            Take a virtual tour of our sterilized, state-of-the-art clinic lounge in Karelibaug, designed specifically to provide calming patient vibes.
          </p>
          <div className="w-12 h-1 bg-brand-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Gallery Interactive Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-1.5 md:gap-2 mb-10">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-4.5 py-1.5 md:py-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-300 cursor-pointer ${
                activeFilter === tab.id
                  ? 'bg-brand-900 border-brand-900 text-white shadow-sm'
                  : 'bg-white border text-slate-600 border-slate-200 hover:text-brand-650 hover:bg-brand-50'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Photos Grid Container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxImage(item)}
              className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-100 bg-slate-900 aspect-[4/3] cursor-pointer"
            >
              {/* Photo */}
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />

              {/* Glassmorphic hover overlay */}
              <div className="absolute inset-0 bg-brand-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="w-11 h-11 rounded-full bg-white text-brand-900 shadow-md flex items-center justify-center scale-75 group-hover:scale-100 transition-transform duration-300">
                  <Eye className="w-5.5 h-5.5" />
                </div>
              </div>

              {/* Title description bar */}
              <div className="absolute bottom-0 inset-x-0 p-4.5 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white">
                <p className="text-xs font-mono uppercase tracking-widest text-brand-300 text-glow-blue font-bold">
                  {item.category === 'reception' ? 'Reception Lounge' : item.category === 'interior' ? 'Treatment Chamber' : item.category === 'equipment' ? 'Advanced Tool' : 'Smiling Patient'}
                </p>
                <p className="text-sm font-semibold truncate mt-1">
                  {item.title}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Full-Screen Lightbox Modal overlay */}
        {lightboxImage && (
          <div className="fixed inset-0 z-55 bg-black/95 flex flex-col justify-between p-4" role="dialog">
            {/* Top Close Control */}
            <div className="flex justify-between items-center py-2 px-4">
              <span className="flex items-center gap-1.5 text-slate-400 text-xs font-semibold">
                <ImageIcon className="w-4 h-4 text-brand-400" />
                <span>Auroma Space Tour Lightbox</span>
              </span>
              <button
                onClick={() => setLightboxImage(null)}
                className="p-2 border border-slate-800 rounded-full bg-slate-900/50 hover:bg-slate-800 text-slate-300 transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Main Picture viewer */}
            <div className="flex-1 flex items-center justify-center max-w-5xl mx-auto p-4 w-full">
              <img
                src={lightboxImage.url}
                alt={lightboxImage.title}
                className="max-h-[75vh] max-w-full object-contain rounded-xl select-none"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Bottom Descriptions and titles */}
            <div className="text-center py-4 bg-slate-950/50 rounded-xl max-w-2xl mx-auto border border-slate-900 px-6.5">
              <span className="font-mono text-[10px] uppercase font-bold tracking-widest text-[#0ea5e9]">
                {lightboxImage.category} spaces
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white mt-1">
                {lightboxImage.title}
              </h3>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { Sparkles, Calendar, HelpCircle, GripVertical } from 'lucide-react';
import { BEFORE_AFTER_GALLERY, CLINIC_INFO } from '../data';
import { BeforeAfterPair } from '../types';

export default function SmileGallery() {
  const [activePairIdx, setActivePairIdx] = useState<number>(0);
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const currentPair: BeforeAfterPair = BEFORE_AFTER_GALLERY[activePairIdx];

  const handleDrag = (clientX: number) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      let percentage = (x / rect.width) * 100;
      if (percentage < 0) percentage = 0;
      if (percentage > 100) percentage = 100;
      setSliderPosition(percentage);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    // Only update if left mouse button is pressed during movement
    if (e.buttons === 1) {
      handleDrag(e.clientX);
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches && e.touches[0]) {
      handleDrag(e.touches[0].clientX);
    }
  };

  // Safe manual touch click response to let users just tap anywhere to update
  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    handleDrag(e.clientX);
  };

  return (
    <section className="py-20 bg-slate-900 border-t border-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-brand-350 uppercase tracking-widest block mb-2">
            Clinical Transformation
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            The Smile Design Portfolio
          </h2>
          <p className="text-slate-400 mt-3 text-sm sm:text-base">
            Witness the real, life-changing therapeutic results achieved at Auroma Dental Clinic. Drag the slider to compare original clinical views to final custom ceramic results.
          </p>
          <div className="w-12 h-1 bg-brand-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Dynamic Selector Buttons */}
        <div className="flex justify-center gap-3 mb-10">
          {BEFORE_AFTER_GALLERY.map((pair, idx) => (
            <button
              key={pair.id}
              onClick={() => {
                setActivePairIdx(idx);
                setSliderPosition(50); // reset position
              }}
              className={`px-4 py-2.5 rounded-lg font-semibold text-xs sm:text-sm tracking-wide border transition-all cursor-pointer ${
                activePairIdx === idx
                  ? 'bg-brand-600 text-white border-brand-500 shadow-md'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white hover:bg-slate-750'
              }`}
            >
              {pair.treatmentName} Showcase
            </button>
          ))}
        </div>

        {/* Double-Column Transformation Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Descriptions */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-500/10 border border-brand-500/25 text-brand-400 rounded-full text-xs font-semibold w-fit">
              <Sparkles className="w-4 h-4" />
              <span>Restorative & Esthetics Excellence</span>
            </div>

            <h3 className="font-display text-2xl font-bold text-white leading-tight">
              {currentPair.title}
            </h3>
            
            <p className="text-slate-350 text-sm sm:text-base leading-relaxed">
              {currentPair.description}
            </p>

            {/* Quick procedural highlight info */}
            <div className="bg-slate-850 border border-slate-800 rounded-xl p-5.5 space-y-3">
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Esthetics Parameters Satisfied</p>
              
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0" />
                <span>Digitally calculated proportions mapped to lower jaw landmarks.</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0" />
                <span>Zero dark edge shadow - E-Max biological translucency matches host bone.</span>
              </div>
            </div>

            <div className="text-xs text-slate-450 italic">
              *All pictures display authentic surgical outcomes with express patient content consent. Every individual mouth biological structure yields tailored tooth shaping parameters.
            </div>
          </div>

          {/* Right Column: Sliding Split Screen Canvas widget */}
          <div className="lg:col-span-7">
            <div className="relative max-w-xl mx-auto bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
              
              {/* Interactive block wrapper */}
              <div
                ref={containerRef}
                onMouseMove={handleMouseMove}
                onTouchMove={handleTouchMove}
                onClick={handleContainerClick}
                className="relative aspect-[4/3] w-full select-none overflow-hidden cursor-ew-resize"
              >
                {/* BEFORE Image (Base layer) */}
                <img
                  src={currentPair.beforeUrl}
                  alt={`${currentPair.title} - Before Treatment`}
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                  referrerPolicy="no-referrer"
                />
                
                {/* Before text tag */}
                <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-md text-xs font-bold font-mono tracking-widest border border-slate-850 uppercase text-slate-330">
                  Initial View
                </div>

                {/* AFTER Image (Top cropped layer) */}
                <div
                  className="absolute inset-x-0 inset-y-0 w-full h-full pointer-events-none"
                  style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
                >
                  <img
                    src={currentPair.afterUrl}
                    alt={`${currentPair.title} - After Veneers`}
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* After text tag */}
                  <div className="absolute top-4 right-4 bg-brand-600/80 backdrop-blur-md px-3 py-1 rounded-md text-xs font-bold font-mono tracking-widest border border-brand-500 uppercase text-brand-100">
                    Final Result
                  </div>
                </div>

                {/* Drag Slider Line Divider */}
                <div
                  className="absolute inset-y-0 w-1 bg-white hover:bg-brand-400 transition-colors pointer-events-none"
                  style={{ left: `${sliderPosition}%` }}
                >
                  {/* Circular Button Handle */}
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white text-slate-900 shadow-2xl flex items-center justify-center border-2 border-brand-500 hover:scale-110 active:scale-95 transition-all">
                    <GripVertical className="w-4 h-4 text-brand-600 font-bold" />
                  </div>
                </div>

              </div>
              
              {/* Micro instructions under slider */}
              <div className="p-4 bg-slate-950 border-t border-slate-900 text-center text-xs text-slate-400 font-semibold">
                👈 Drag the handle left or right to inspect the ceramic crown margin finish 👉
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

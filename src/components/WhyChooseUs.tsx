/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import * as Icons from 'lucide-react';
import { WHY_CHOOSE_US } from '../data';

export default function WhyChooseUs() {
  
  // Custom secure icon resolver matching our static data structure
  const getChooseIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shield': return <Icons.Shield className="w-5.5 h-5.5" />;
      case 'Zap': return <Icons.Zap className="w-5.5 h-5.5" />;
      case 'PlusCircle': return <Icons.PlusCircle className="w-5.5 h-5.5" />;
      case 'PenTool': return <Icons.PenTool className="w-5.5 h-5.5" />;
      case 'Heart': return <Icons.Heart className="w-5.5 h-5.5" />;
      case 'Tv': return <Icons.Tv className="w-5.5 h-5.5" />;
      default: return <Icons.Check className="w-5.5 h-5.5" />;
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-brand-650 uppercase tracking-widest block mb-2">
            Clinical Distinction
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            An Uncompromising Dental Standard
          </h2>
          <p className="text-slate-655 mt-3 text-sm sm:text-base">
            At Auroma, we marry absolute surgical engineering with a warm, empathetic clinic design, removing the traditional fear around dental treatments.
          </p>
          <div className="w-12 h-1 bg-brand-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Six-pillar grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => (
            <div
              key={idx}
              className="bg-brand-50/20 hover:bg-brand-50/60 border border-slate-100 rounded-2xl p-6.5 transition-all duration-300 hover:shadow-lg hover:border-brand-200"
            >
              {/* Icon Container */}
              <div className="w-11 h-11 rounded-lg bg-brand-500 text-white flex items-center justify-center shadow-md shadow-brand-500/10 mb-5">
                {getChooseIcon(item.icon)}
              </div>

              {/* Title */}
              <h3 className="font-display text-lg font-bold text-slate-950 mb-3.5">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-slate-600 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Quality assurance footer banner */}
        <div className="bg-brand-900 text-white rounded-2xl p-6.5 mt-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-1">
            <h4 className="font-display text-lg font-extrabold text-white text-glow-blue">Hygienic Protocol Reassurance</h4>
            <p className="text-brand-200 text-xs sm:text-sm">We provide pre-packed sterilizer pouches opened right in front of you at the beginning of each session.</p>
          </div>
          <span className="bg-teal-brand-500 text-slate-950 text-xs font-black uppercase tracking-widest px-4 py-2 rounded-xl text-center">
            Zero-Hepatitis Certifiable
          </span>
        </div>

      </div>
    </section>
  );
}

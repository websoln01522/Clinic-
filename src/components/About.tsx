/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldAlert, Sparkles, Award, ShieldCheck, CheckSquare } from 'lucide-react';
import { CLINIC_OVERVIEW } from '../data';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-brand-650 uppercase tracking-widest block mb-2">
            Establishment Overview
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Auroma Dental Clinic & Oral Cancer Detection Centre
          </h2>
          <div className="w-16 h-1.5 bg-brand-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Highlight Stats Block */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 mb-16">
          {CLINIC_OVERVIEW.stats.map((stat, idx) => (
            <div 
              key={idx} 
              className="bg-brand-50 border border-brand-100 rounded-2xl p-6 text-center shadow-xs hover:shadow-md hover:border-brand-200 transition-all duration-300"
            >
              <p className="font-display text-3xl sm:text-4xl font-black text-brand-700">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 font-semibold mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Narrative & Visual Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Aesthetic Clinical Multi-Image Frame */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-4 bg-teal-brand-100/30 rounded-3xl blur-2xl pointer-events-none" />
            <div className="relative border border-slate-100 rounded-2xl overflow-hidden shadow-xl bg-slate-900">
              <img
                src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&q=80&w=800"
                alt="Sterilized Dental Consultation Karelibaug"
                className="w-full object-cover aspect-[4/3]"
                referrerPolicy="no-referrer"
              />
              <div className="p-6 bg-slate-950 text-white">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-900 flex items-center justify-center text-teal-brand-100 shrink-0 border border-brand-800">
                    <ShieldCheck className="w-5.5 h-5.5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Advanced Sterility Seal</h4>
                    <p className="text-xs text-slate-400 mt-0.5">We perform Class-B vacuum sterilization on all intra-oral surgical handpieces.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Little overlapping luxury guarantee card */}
            <div className="absolute bottom-16 -right-6 bg-white border border-slate-100 rounded-2xl p-4 shadow-xl max-w-[200px] hidden sm:block">
              <div className="flex items-center gap-2 mb-1">
                <Award className="w-5 h-5 text-amber-600 h-fit" />
                <span className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">ISO 9001:2015</span>
              </div>
              <p className="text-[11px] text-slate-550 leading-relaxed font-medium">Standardized healthcare delivery systems and client record security measures.</p>
            </div>
          </div>

          {/* Right: Narrative Texts & Focus Points */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <h3 className="font-display text-2xl font-bold text-slate-900 leading-tight">
              {CLINIC_OVERVIEW.title}
            </h3>
            <p className="text-[14px] uppercase tracking-wider font-extrabold text-brand-650 leading-none">
              {CLINIC_OVERVIEW.subtitle}
            </p>

            {/* Description Paragraphs */}
            <div className="flex flex-col space-y-4 text-slate-650 text-sm sm:text-base leading-relaxed">
              {CLINIC_OVERVIEW.paragraphs.map((p, idx) => (
                <p key={idx}>
                  {p}
                </p>
              ))}
            </div>

            {/* Core Values / Commitments Checklist */}
            <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-start gap-2.5">
                <CheckSquare className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <span className="font-bold text-slate-900 block">Personalized Consultation</span>
                  <span className="text-slate-550 text-xs">A custom blueprint tailored to your medical history and specific symptoms.</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckSquare className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <span className="font-bold text-slate-900 block">Experienced Specialist Group</span>
                  <span className="text-slate-550 text-xs">MDS specialty diagnostic and surgery support available daily.</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

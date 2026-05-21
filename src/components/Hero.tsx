/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck, MessageSquare, Phone, Activity, Star } from 'lucide-react';
import { CLINIC_INFO } from '../data';

interface HeroProps {
  onBookClick: () => void;
}

export default function Hero({ onBookClick }: HeroProps) {
  
  // Custom pre-filled whatsapp message for easy customer onboarding
  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsapp}?text=Hello%20Auroma%20Dental%20Clinic,%20I%20would%20like%20to%20book%20an%20appointment%20for%20a%20dental%20consultation%20/%20oral%20screening.`;

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-to-br from-brand-50 via-white to-brand-100/50 overflow-hidden">
      {/* Decorative architectural background graphics */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-brand-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-teal-brand-100/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Hero Text Copy */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            {/* Trust badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-100 border border-brand-200 text-brand-800 rounded-full text-xs font-semibold w-fit shadow-xs">
              <ShieldCheck className="w-4 h-4 text-brand-600" />
              <span>Specialized Oral Oncology & Advanced Dental Care</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-extrabold text-slate-950 tracking-tight leading-tight">
              A Healthy Smile Begins With <span className="text-brand-600 block sm:inline">Advanced Diagnostics & Precision Care</span>
            </h1>

            {/* Narrative description */}
            <p className="text-base sm:text-lg text-slate-650 max-w-xl leading-relaxed">
              Experience world-class, anxiety-free dentistry at <span className="font-semibold text-slate-900">Auroma Dental Clinic</span> in Vadodara. Combining highly-expert MDS dental surgeons with Gujarat's premier early-stage <span className="font-semibold text-teal-brand-600 underline decoration-teal-brand-200 decoration-2">Oral Cancer Screening</span> protocols.
            </p>

            {/* Key Clinical Trust Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 py-2">
              <div className="flex items-center gap-2.5 text-sm text-slate-705">
                <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                  <Activity className="w-3.5 h-3.5" />
                </div>
                <span>Painless Single-Sitting Root Canals</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-slate-705">
                <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
                <span>Class-B Hospital-Grade Sterilization</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-slate-705">
                <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                  <Activity className="w-3.5 h-3.5" />
                </div>
                <span>Advanced Titanium Implantology</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-slate-705">
                <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
                <span>Specialized Pre-cancer Screenings</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              {/* WhatsApp Appointment Trigger */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                id="hero-whatsapp-btn"
                className="inline-flex items-center justify-center gap-2 px-6 py-4.5 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold rounded-xl shadow-lg shadow-emerald-500/10 hover:shadow-xl hover:shadow-emerald-500/20 active:scale-[0.98] transition-all text-base text-center"
              >
                <MessageSquare className="w-5.5 h-5.5 fill-white" />
                <span>Book via WhatsApp Now</span>
              </a>

              {/* General Consultation Form/Call CTAs */}
              <button
                onClick={onBookClick}
                id="hero-book-btn"
                className="inline-flex items-center justify-center gap-2 px-6 py-4.5 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-lg shadow-brand-500/10 hover:shadow-xl hover:shadow-brand-500/20 active:scale-[0.98] transition-all text-base text-center cursor-pointer"
              >
                <span>Request Clinical Evaluation</span>
              </button>
            </div>

            {/* Google Rating Trust Bar */}
            <div className="flex items-center gap-3 pt-4 border-t border-slate-100 w-fit">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4.5 h-4.5 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <span className="text-xs sm:text-sm text-slate-600 font-medium">
                4.9/5 Average Patient Rating on Google Business
              </span>
            </div>
          </div>

          {/* Right Column: Hero Graphic Banner */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            {/* Aesthetic framing decoration */}
            <div className="absolute -inset-2 bg-gradient-to-tr from-brand-500 to-teal-brand-500 rounded-3xl opacity-10 blur-xl" />
            
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white bg-slate-900 aspect-[4/3] sm:aspect-video lg:aspect-square">
              {/* Premium curated dental practice image */}
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800"
                alt="Auroma Dental and Oral Diagnostics Room"
                className="w-full h-full object-cover opacity-90 transition-transform duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950/70 via-transparent to-transparent pointer-events-none" />

              {/* In-image clinical badges */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 rounded-xl p-4 shadow-lg backdrop-blur-md border border-slate-100">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-teal-brand-100 flex items-center justify-center text-teal-brand-750 shrink-0">
                    <Activity className="w-5.5 h-5.5 animate-pulse" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-brand-700 uppercase tracking-wider">Clinical Cleanliness Guarantee</p>
                    <p className="text-xs text-slate-800 font-medium mt-0.5 leading-snug">Class-B Triple Autoclave parameters are checked per slot to verify surgical sterility.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Consultation Call Card */}
            <div className="absolute -top-6 -right-2 md:-right-6 bg-white border border-brand-100 rounded-2xl p-4 shadow-xl hidden sm:flex items-center gap-3.5 max-w-[240px] animate-bounce-slow">
              <div className="w-10 h-10 rounded-full bg-brand-50 flex items-center justify-center text-brand-600 shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Local Helpline</p>
                <a href={`tel:${CLINIC_INFO.phone}`} className="text-sm font-extrabold text-slate-900 block hover:text-brand-500 truncate mt-0.5">
                  {CLINIC_INFO.phone}
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

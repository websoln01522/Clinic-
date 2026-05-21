/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Heart, ShieldCheck, Phone, Mail, Award, ArrowUp } from 'lucide-react';
import { CLINIC_INFO } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-brand-950 text-slate-300 pt-16 pb-8 border-t border-brand-900 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Segment: Brand Title & Navigation Links */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-brand-900">
          
          {/* Clinic Brand Columns */}
          <div className="md:col-span-5 flex flex-col space-y-4">
            <span className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center text-white font-black shadow-md">
                <Heart className="w-5 h-5 fill-white" />
              </div>
              <span className="font-display font-extrabold text-white text-md tracking-wider">
                AUROMA DENTAL CLINIC
              </span>
            </span>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm font-medium">
              A premium patient-focused dental practice and authorized early-stage oral mucosal cancer detection and screening clinic situated in Karelibaug, Vadodara.
            </p>

            {/* Static local trust tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="bg-brand-900 border border-brand-850 px-2.5 py-1 rounded-md text-[10px] uppercase font-bold text-teal-brand-400 font-mono tracking-wider">
                Trusted Dental Care in Vadodara
              </span>
              <span className="bg-brand-900 border border-brand-850 px-2.5 py-1 rounded-md text-[10px] uppercase font-bold text-brand-300 font-mono tracking-wider">
                Advanced Oral Solutions
              </span>
            </div>
          </div>

          {/* Quick utility Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-3 text-xs sm:text-sm font-medium">
            <div>
              <p className="font-display font-bold text-white text-xs uppercase tracking-widest mb-3.5 text-brand-300">
                Clinic Pathways
              </p>
              <ul className="space-y-2.5">
                <li><a href="#about" className="hover:text-white transition-colors">Overview</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Dental Treatments</a></li>
                <li><a href="#cancer-detection" className="hover:text-white text-rose-300 transition-colors">Oncology screening</a></li>
                <li><a href="#doctors" className="hover:text-white transition-colors">Surgeon Faculty</a></li>
              </ul>
            </div>
            <div>
              <p className="font-display font-bold text-white text-xs uppercase tracking-widest mb-3.5 text-brand-100">
                Support
              </p>
              <ul className="space-y-2.5">
                <li><a href="#gallery" className="hover:text-white transition-colors">Clinic Space Tour</a></li>
                <li><a href="#faqs" className="hover:text-white transition-colors">Patient FAQs</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact Desk</a></li>
              </ul>
            </div>
          </div>

          {/* Contact Details Quick Call Block */}
          <div className="md:col-span-3 flex flex-col space-y-4">
            <p className="font-display font-bold text-white text-xs uppercase tracking-widest text-[#ca8a04]">
              Emergency Booking
            </p>
            
            <a href={`tel:${CLINIC_INFO.phone}`} className="flex items-center gap-2 px-4 py-3 bg-brand-900 hover:bg-brand-850 border border-brand-800 rounded-xl transition-all w-fit">
              <Phone className="w-4 h-4 text-brand-400 shrink-0" />
              <div className="text-left font-sans">
                <span className="text-[10px] uppercase text-slate-400 block font-mono">Dial Helpline</span>
                <span className="text-xs sm:text-sm font-bold text-white">{CLINIC_INFO.phone}</span>
              </div>
            </a>

            <div className="text-[11px] text-slate-500 leading-normal font-semibold">
              Signature Complex, Karelibaug Circle, Vadodara, Gujarat 390018
            </div>
          </div>

        </div>

        {/* Middle Segment: Official Licensing and registration board */}
        <div className="py-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center border-b border-brand-900 text-xs text-slate-400 font-medium">
          <div className="space-y-2 text-center md:text-left">
            <span className="flex items-center justify-center md:justify-start gap-1.5 font-bold text-white uppercase tracking-wider text-[11px]">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Gujarat State Dental Licensing Compliance</span>
            </span>
            <p className="text-slate-500 leading-relaxed max-w-xl">
              Auroma Dental Clinic operations fully comply with the Clinical Establishments Act and Gujarat State Dental Council protocols under standard GGG license matrices.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-end gap-4 text-center">
            <div className="flex items-center gap-1.5 font-bold text-glow-teal text-teal-brand-350">
              <Award className="w-5 h-5" />
              <span>Class-B Sterilization Standard</span>
            </div>
            <span className="hidden sm:inline text-brand-800">|</span>
            <span className="text-slate-450 font-semibold text-[11px]">ISO 9001:2015 Certifying Authority</span>
          </div>
        </div>

        {/* Bottom Segment: Disclaimers and Copyrights */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-2 text-center md:text-left">
            <p className="text-slate-500 text-[10px] leading-relaxed max-w-4xl font-medium">
              *HEALTH DISCLAIMER: All information, dental symptoms analysis trackers, OSMF warnings, and cosmetic before/after reviews on this resource are intended solely for educational patient awareness. Online calculators do not replace physical clinical diagnoses, professional head palpations, dental radiograms (RVG), or cytological punch biopsies by MDS oncology surgeons.
            </p>
            <p className="text-slate-500 text-xs font-semibold">
              © {currentYear} Auroma Dental Clinic & Oral Cancer Detection Centre. All clinical rights reserved.
            </p>
          </div>

          {/* Quick Back to top trigger */}
          <button
            onClick={handleScrollToTop}
            id="scroll-to-top-btn"
            className="p-3 bg-brand-900 hover:bg-brand-850 rounded-full border border-brand-850 text-slate-300 hover:text-white transition-all cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}

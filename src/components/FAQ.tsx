/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, BookOpen } from 'lucide-react';
import { FAQS } from '../data';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'All Inquiries' },
    { id: 'Screening', name: 'Oncology & Screening' },
    { id: 'Treatments', name: 'Pain & Treatments' },
    { id: 'Cosmetic', name: 'Cosmetics & Align' },
    { id: 'General', name: 'General & Timings' }
  ];

  const filteredFaqs = selectedSubCategory === 'all'
    ? FAQS
    : FAQS.filter(faq => faq.category === selectedSubCategory);

  const toggleAccordion = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faqs" className="py-20 bg-brand-50/20 border-t border-brand-100/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-brand-650 uppercase tracking-widest block mb-2">
            Patient Education Desk
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Frequently Clinical Questions
          </h2>
          <p className="text-slate-655 mt-3 text-sm sm:text-base">
            Understand your symptom paths, screening details, and anesthesia pain-mitigation protocols with honest, professional advice.
          </p>
          <div className="w-12 h-1 bg-brand-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center gap-1.5 md:gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedSubCategory(cat.id);
                setOpenIdx(0); // auto reset to first item when category shifts
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                selectedSubCategory === cat.id
                  ? 'bg-brand-600 border-brand-600 text-white'
                  : 'bg-white border text-slate-650 border-slate-200 hover:text-brand-650 hover:bg-slate-50'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Accordions Stack */}
        <div className="space-y-3.5">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openIdx === idx;

            return (
              <div
                key={idx}
                className={`bg-white border rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen 
                    ? 'border-brand-300 shadow-md' 
                    : 'border-slate-100 hover:border-brand-100 shadow-xs'
                }`}
              >
                {/* Accordion Trigger Header */}
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full flex items-center justify-between text-left p-5 text-slate-900 font-display font-semibold text-sm sm:text-base focus:outline-none"
                >
                  <span className="flex items-start gap-3 flex-1 min-w-0 pr-4">
                    <HelpCircle className={`w-5 h-5 shrink-0 transition-colors ${
                      isOpen ? 'text-brand-500' : 'text-slate-400'
                    }`} />
                    <span className="leading-snug">{faq.question}</span>
                  </span>
                  
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-brand-600 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </button>

                {/* Body Accordion Panel */}
                <div className={`transition-all duration-300 ${
                  isOpen ? 'max-h-96 border-t border-slate-50 py-5 px-6.5 bg-slate-50/50' : 'max-h-0 overflow-hidden'
                }`}>
                  <p className="text-slate-650 text-sm leading-relaxed whitespace-pre-line">
                    {faq.answer}
                  </p>
                  
                  {/* Category marker tag in panel */}
                  <div className="mt-4 flex items-center gap-1 text-[10px] uppercase font-mono tracking-widest text-[#0d9488] font-bold">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Topic: {faq.category} Healthcare Guidelines</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Dynamic CTA box under FAQ */}
        <div className="mt-12 text-center text-xs sm:text-sm text-slate-500">
          Have a unique clinical symptom or specific dental crown budget inquiry? 
          <a href="#contact" className="text-brand-600 font-bold ml-1.5 hover:underline decoration-brand-300">
            Send our diagnostic desk a direct inquiry message.
          </a>
        </div>

      </div>
    </section>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Star, MessageSquare, ShieldCheck, ThumbsUp } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-brand-650 uppercase tracking-widest block mb-2">
            Shared Patient Stories
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Loved & Trusted by Vadodara Families
          </h2>
          <p className="text-slate-655 mt-3 text-sm sm:text-base">
            Read real medical feedback from clients who experienced our pain-management pathways, restorative implants, and specialized early diagnostics in Karelibaug.
          </p>
          <div className="w-12 h-1 bg-brand-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Google Reviews Style Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6.5">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="bg-slate-50 border border-slate-100/80 rounded-2xl p-6.5 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Author Info Bar */}
                <div className="flex justify-between items-start mb-5">
                  <div className="flex items-center gap-3">
                    {/* Circle Avatar placeholder */}
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-extrabold ${review.avatarColor}`}>
                      {review.author[0]}
                    </div>
                    <div>
                      <span className="font-bold text-slate-950 block text-sm sm:text-base leading-none">
                        {review.author}
                      </span>
                      <span className="text-slate-500 text-[11px] font-semibold mt-1 block">
                        {review.role}
                      </span>
                    </div>
                  </div>

                  {/* Rating Info */}
                  <div className="flex flex-col items-end gap-1">
                    <div className="flex text-amber-500">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                      ))}
                    </div>
                    <span className="text-[10px] text-slate-400 font-medium font-mono">
                      {review.date}
                    </span>
                  </div>
                </div>

                {/* Review Body Text */}
                <p className="text-slate-700 text-sm leading-relaxed italic">
                  "{review.text}"
                </p>
              </div>

              {/* Bottom Verification Tick */}
              <div className="mt-6 pt-4 border-t border-slate-200/50 flex justify-between items-center text-[11px] text-slate-400">
                <span className="flex items-center gap-1 text-emerald-600 font-bold bg-emerald-50 px-2.5 py-1 rounded-md">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Verified Consultation Outlay</span>
                </span>
                
                <span className="flex items-center gap-1 font-semibold text-slate-500">
                  <ThumbsUp className="w-3 h-3 text-brand-500" />
                  <span>Helpful Google Review</span>
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Aggregate Social Proof widget under reviews */}
        <div className="mt-12 text-center bg-brand-50 border border-brand-100 rounded-2xl p-5 max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4 text-slate-700 text-xs sm:text-sm font-semibold">
          <div className="flex items-center gap-1.5 font-bold text-brand-800">
            <MessageSquare className="w-5 h-5 text-brand-600" />
            <span>4.9 Star Rating</span>
          </div>
          <span className="hidden sm:inline text-slate-300">|</span>
          <span>Aggregated from over 450+ verified patient business indexes in Vadodara.</span>
        </div>

      </div>
    </section>
  );
}

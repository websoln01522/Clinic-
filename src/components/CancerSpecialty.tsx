/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShieldAlert, AlertTriangle, CheckCircle, HelpCircle, Activity, ChevronRight, CheckSquare } from 'lucide-react';
import { CANCER_DETECTION_FACTS, CLINIC_INFO } from '../data';

export default function CancerSpecialty() {
  const [habitScore, setHabitScore] = useState<number | null>(null);
  const [checkedSymptoms, setCheckedSymptoms] = useState<string[]>([]);

  const questions = [
    { id: 'q1', text: 'Have you used betel nut (supari), gutka, mawa, or tobacco in the last 12 months?' },
    { id: 'q2', text: 'Do you have an oral ulcer, sores, or burning sensation to spicy food lasting over 14 days?' },
    { id: 'q3', text: 'Have you noticed any white, red, or mixed dark patches inside your cheeks or tongue?' },
    { id: 'q4', text: 'Do you feel stiffness in your jaws or have trouble opening your mouth fully (OSMF warning)?' },
    { id: 'q5', text: 'Do you have a sharp or broken tooth continuously rubbing against your tongue or gums?' }
  ];

  const handleSymptomToggle = (id: string) => {
    if (checkedSymptoms.includes(id)) {
      setCheckedSymptoms(checkedSymptoms.filter(item => item !== id));
    } else {
      setCheckedSymptoms([...checkedSymptoms, id]);
    }
  };

  const calculateRisk = () => {
    const score = checkedSymptoms.length;
    setHabitScore(score);
  };

  const getRiskReport = (score: number) => {
    if (score === 0) {
      return {
        level: "Low Risk Profile",
        color: "text-emerald-700 bg-emerald-50 border-emerald-200",
        action: "Excellent! Standard bi-annual routine family dental consultation at Karelibaug is enough to maintain your bright, healthy smile."
      };
    } else if (score <= 2) {
      return {
        level: "Moderate Risk Profile Identified",
        color: "text-amber-700 bg-amber-50 border-amber-200",
        action: "We recommend booking a professional optical oral screening at Auroma Dental Clinic. Spotting micro-changes early removes the worry before symptoms compound."
      };
    } else {
      return {
        level: "Urgent/High Risk Profile Detected",
        color: "text-rose-700 bg-rose-50 border-rose-200 animate-pulse",
        action: "Please do not ignore this. Book an immediate physical diagnostics appointment with Dr. Arpan Shah (MDS - Oral Diagnostics) in Karelibaug for a complete examination. Early interception solves most cases seamlessly."
      };
    }
  };

  return (
    <section id="cancer-detection" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative dark graphics */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-800/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-rose-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-500/10 border border-rose-500/25 text-rose-400 rounded-full text-xs font-bold w-fit mb-4">
            <ShieldAlert className="w-4 h-4" />
            <span>Dedicated Prevention Division</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Advanced Non-Invasive Oral Cancer Screening
          </h2>
          <p className="text-slate-400 mt-3 text-sm sm:text-base leading-relaxed">
            Leading Vadodara's battle against pre-malignant mucosal lesions, leukoplakia, and submucous fibrosis (OSMF).
          </p>
          <div className="w-12 h-1 bg-rose-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Narrative & Statistics Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16 pb-16 border-b border-slate-800">
          
          {/* Left Column: Facts */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-display text-2xl font-bold text-white text-glow-teal leading-tight">
              {CANCER_DETECTION_FACTS.title}
            </h3>
            
            <p className="text-slate-350 text-sm sm:text-base leading-relaxed">
              {CANCER_DETECTION_FACTS.narrative}
            </p>

            {/* Facts Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CANCER_DETECTION_FACTS.keyPoints.map((point, idx) => (
                <div key={idx} className="bg-slate-850/50 rounded-xl p-4.5 border border-slate-800">
                  <span className="font-bold text-teal-brand-350 block text-sm sm:text-base mb-1.5">{point.title}</span>
                  <span className="text-slate-400 text-xs sm:text-sm leading-relaxed">{point.description}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Key Diagnostic Stats Box */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-850 to-slate-900 border border-slate-800 rounded-2xl p-6.5 relative">
            <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-rose-500/15 flex items-center justify-center text-rose-500">
              <Activity className="w-5 h-5 animate-pulse" />
            </div>

            <h4 className="font-display text-lg font-bold text-white mb-6 uppercase tracking-wider text-glow-blue">Diagnostic Odds</h4>
            
            <div className="space-y-6">
              {CANCER_DETECTION_FACTS.statsBox.map((stat, idx) => (
                <div key={idx} className="flex items-start gap-4 pb-5 last:pb-0 last:border-b-0 border-b border-slate-800/80">
                  <span className="font-display text-3xl font-black text-rose-400 leading-none shrink-0 w-20">
                    {stat.pct}
                  </span>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mt-0.5">
                    {stat.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Warning Signs Section & Interactive screener */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Warning signs cards */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-display text-xl font-bold text-white flex items-center gap-2">
              <AlertTriangle className="w-5.5 h-5.5 text-rose-500" />
              <span>Symptomatic Warnings: Do Not Ignore These</span>
            </h3>

            <div className="grid grid-cols-1 gap-3">
              {CANCER_DETECTION_FACTS.warningSigns.map((sign, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-slate-850 border border-slate-800 rounded-xl p-4">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500 shrink-0 mt-1.5" />
                  <p className="text-slate-300 text-sm leading-relaxed font-medium">
                    {sign.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="text-slate-400 text-xs italic leading-normal">
              Disclaimer: Online screening is strictly for patient habit-risk awareness. It does not replace a physical clinical examination, intra-oral visualization, or cytological punch biopsy by an MDS Oral Diagnostician.
            </div>
          </div>

          {/* Interactive Screener widget */}
          <div className="lg:col-span-6">
            <div className="bg-white text-slate-900 rounded-2xl p-6.5 border border-slate-200 shadow-xl relative">
              <div className="absolute top-4 right-4 text-brand-600">
                <HelpCircle className="w-6 h-6" />
              </div>

              <h3 className="font-display text-lg font-bold text-slate-900 mb-2">
                Oral Health & Habit-Risk Assessor
              </h3>
              <p className="text-slate-500 text-xs mb-5">
                Check any traits or conditions that currently match your clinical profile to evaluate your diagnostic risk level.
              </p>

              {/* Checklist */}
              <div className="space-y-3 mb-6">
                {questions.map((q) => (
                  <label
                    key={q.id}
                    className={`flex items-start gap-3 p-3 rounded-xl border text-slate-800 text-xs sm:text-sm font-semibold cursor-pointer transition-all ${
                      checkedSymptoms.includes(q.id)
                        ? 'border-brand-500 bg-brand-50/70 text-brand-950'
                        : 'border-slate-100 bg-slate-50 hover:bg-slate-100/55'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checkedSymptoms.includes(q.id)}
                      onChange={() => handleSymptomToggle(q.id)}
                      className="mt-0.5 accent-brand-600 rounded"
                    />
                    <span>{q.text}</span>
                  </label>
                ))}
              </div>

              {/* Assessment Submit */}
              <div className="flex flex-col gap-4">
                <button
                  onClick={calculateRisk}
                  id="risk-evaluator-btn"
                  className="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm rounded-xl shadow-md transition-all cursor-pointer text-center"
                >
                  Generate Safety Assessment
                </button>

                {/* Score Showcase Result */}
                {habitScore !== null && (
                  <div className={`p-4 rounded-xl border transition-all ${getRiskReport(habitScore).color}`}>
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-2 h-2 rounded-full bg-current animate-ping" />
                      <span className="font-bold text-sm">{getRiskReport(habitScore).level}</span>
                    </div>
                    <p className="text-xs leading-relaxed opacity-95">
                      {getRiskReport(habitScore).action}
                    </p>
                    
                    {habitScore > 0 && (
                      <div className="mt-4 flex gap-2">
                        <a
                          href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=Hello%20Auroma%20Clinic,%20I%20just%20completed%2520the%2520Oral%2520Cancer%2520Risk%2520Assessor%2520and%2520noted%2520some%2520symptoms.%2520I%25252520would%25252520like%25252520to%25252520book%25252520a%25252520screening.`}
                          target="_blank"
                          rel="noreferrer"
                          id="risk-whatsapp-booking"
                          className="px-3.5 py-1.5 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs rounded-lg flex items-center gap-1.5 transition-all w-fit"
                        >
                          <span>Secure Screening via WhatsApp</span>
                          <ChevronRight className="w-3 h-3" />
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

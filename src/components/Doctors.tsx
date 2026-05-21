/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Award, ShieldCheck, GraduationCap, FileText, CheckCircle2 } from 'lucide-react';
import { DOCTORS } from '../data';
import { Doctor } from '../types';

export default function Doctors() {
  const [activeTab, setActiveTab] = useState<number>(0);
  const currentDoctor: Doctor = DOCTORS[activeTab];

  return (
    <section id="doctors" className="py-20 bg-brand-50/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-brand-650 uppercase tracking-widest block mb-2">
            Medical Faculty
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Specialist Oral Surgeons
          </h2>
          <p className="text-slate-655 mt-3 text-sm sm:text-base">
            Headed by expert MDS practitioners, our clinical specialists represent years of combined experience in complex implant surgery and oral tissue diagnostics.
          </p>
          <div className="w-12 h-1 bg-brand-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Tab Selection */}
        <div className="flex justify-center gap-4 mb-12">
          {DOCTORS.map((doc, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`px-5 py-3 rounded-xl font-display font-bold text-sm sm:text-base border transition-all duration-300 cursor-pointer ${
                activeTab === idx
                  ? 'bg-brand-600 text-white border-brand-600 shadow-md shadow-brand-500/10'
                  : 'bg-white text-slate-700 border-slate-200 hover:text-brand-650 hover:bg-slate-50'
              }`}
            >
              {doc.name} <span className="font-medium text-xs block mt-0.5 opacity-85">{doc.role.split(" & ")[0]}</span>
            </button>
          ))}
        </div>

        {/* Doctor Details Container */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl transition-all duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left: Professional Portrait Photo */}
            <div className="lg:col-span-5 relative">
              <div className="absolute -inset-4 bg-brand-100/50 rounded-2xl blur-xl pointer-events-none" />
              <div className="relative rounded-2xl overflow-hidden shadow-lg border-2 border-slate-50 bg-slate-100 aspect-[10/12] max-w-sm mx-auto">
                <img
                  src={currentDoctor.image}
                  alt={currentDoctor.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                />
                
                {/* Years Experience Badge overlay */}
                <div className="absolute bottom-4 left-4 right-4 bg-brand-950/80 backdrop-blur-md text-white rounded-xl p-3 text-center border border-white/10">
                  <span className="font-mono text-center block text-xs tracking-wider uppercase font-semibold text-brand-300">
                    Affiliation & Tenure
                  </span>
                  <span className="font-display font-extrabold text-sm sm:text-base block mt-0.5">
                    {currentDoctor.experience}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Credentials bio */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Name & Degrees */}
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-50 border border-brand-100 text-brand-700 rounded-full text-xs font-bold w-fit mb-3">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Licensed GDC Specialist</span>
                </span>
                
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 leading-tight">
                  {currentDoctor.name}
                </h3>
                <p className="text-teal-brand-600 font-bold text-xs sm:text-sm mt-1.5 uppercase tracking-wider">
                  {currentDoctor.specialty}
                </p>
                
                {/* Academic degrees list */}
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {currentDoctor.degrees.map((deg, idx) => (
                    <span key={idx} className="bg-slate-100 border border-slate-150 text-slate-800 text-xs font-semibold px-2.5 py-1 rounded-md flex items-center gap-1">
                      <GraduationCap className="w-3.5 h-3.5 text-slate-505" />
                      {deg}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bio paragraphs */}
              <div className="space-y-4 text-slate-655 text-sm sm:text-base leading-relaxed">
                {currentDoctor.bio.map((p, idx) => (
                  <p key={idx}>
                    {p}
                  </p>
                ))}
              </div>

              {/* Accolades checklist */}
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <Award className="w-4.5 h-4.5 text-amber-600" />
                  <span>Notable Career Milestones</span>
                </h4>
                <div className="grid grid-cols-1 gap-2">
                  {currentDoctor.achievements.map((ach, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Government & Council registrations */}
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 mt-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <FileText className="w-4.5 h-4.5 text-slate-500" />
                  <span>State & National Professional Board</span>
                </h4>
                <div className="space-y-1">
                  {currentDoctor.registrations.map((reg, idx) => (
                    <p key={idx} className="text-slate-655 font-semibold text-xs leading-relaxed">
                      • {reg}
                    </p>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

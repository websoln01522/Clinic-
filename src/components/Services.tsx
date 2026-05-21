/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { SERVICES, CLINIC_INFO } from '../data';
import { Service } from '../types';

export default function Services() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalService, setActiveModalService] = useState<Service | null>(null);

  // Categories list for interactive filter pills
  const filterCategories = [
    { id: 'all', name: 'All Treatments' },
    { id: 'oral-cancer-screening', name: 'Oral Oncology' },
    { id: 'cosmetic-dentistry', name: 'Aesthetic / Veneers' },
    { id: 'restorative-dentistry', name: 'Restorative Care' },
    { id: 'preventive-dentistry', name: 'Preventive Care' },
    { id: 'family-dental-care', name: 'Family & Seniors' }
  ];

  const filteredServices = selectedCategory === 'all'
    ? SERVICES
    : SERVICES.filter(service => service.category === selectedCategory);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck': return <Icons.ShieldCheck className="w-6 h-6" />;
      case 'Heart': return <Icons.Heart className="w-6 h-6" />;
      case 'Sparkles': return <Icons.Sparkles className="w-6 h-6" />;
      case 'Award': return <Icons.Award className="w-6 h-6" />;
      case 'Sun': return <Icons.Sun className="w-6 h-6" />;
      case 'FileText': return <Icons.FileText className="w-6 h-6" />;
      case 'Scissors': return <Icons.Scissors className="w-6 h-6" />;
      case 'Compass': return <Icons.Compass className="w-6 h-6" />;
      default: return <Icons.Activity className="w-6 h-6" />;
    }
  };

  const getWhatsAppMessageUrl = (serviceTitle: string) => {
    const text = encodeURIComponent(`Hello Auroma Dental Clinic. I would like to book an appointment for "${serviceTitle}" at your Karelibaug clinic.`);
    return `https://wa.me/${CLINIC_INFO.whatsapp}?text=${text}`;
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-brand-650 uppercase tracking-widest block mb-2">
            Clinical Services
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Premium Advanced Interventions
          </h2>
          <p className="text-slate-650 mt-3 text-sm sm:text-base">
            Offering pain-managed dental solutions, metal-free cosmetic crowns, and expert oral mucosal oncology screenings with high-fidelity diagnostics tools.
          </p>
          <div className="w-12 h-1 bg-brand-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Filter Navigation Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filterCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full border transition-all duration-300 cursor-pointer ${
                selectedCategory === category.id
                  ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                  : 'bg-white text-slate-650 border-slate-200 hover:text-brand-650 hover:bg-brand-50 hover:border-brand-100'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => {
            const isSpecialized = service.isSpecialized;

            return (
              <div
                key={service.id}
                onClick={() => setActiveModalService(service)}
                className={`group relative bg-white border rounded-2xl p-6.5 cursor-pointer shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between ${
                  isSpecialized 
                    ? 'border-brand-200 bg-gradient-to-b from-brand-50/15 via-white to-white' 
                    : 'border-slate-100'
                }`}
              >
                {/* Specialized Tag banner */}
                {isSpecialized && (
                  <span className="absolute top-4 right-4 inline-flex items-center gap-1 px-2.5 py-0.5 bg-brand-100 text-brand-800 text-[10px] uppercase tracking-wider font-extrabold rounded-full">
                    <Icons.Award className="w-3 h-3 text-brand-600" />
                    Specialized Department
                  </span>
                )}

                <div>
                  {/* Service Icon inside a container */}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                    service.category === 'oral-cancer-screening'
                      ? 'bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white'
                      : 'bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white'
                  } transition-all duration-300`}>
                    {getServiceIcon(service.icon)}
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-lg font-bold text-slate-900 mt-5 group-hover:text-brand-600 transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 text-sm mt-3 leading-relaxed line-clamp-3">
                    {service.description}
                  </p>
                </div>

                {/* Micro interactivity footer inside card */}
                <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between text-brand-600 text-xs font-bold font-display group-hover:text-brand-700">
                  <span className="flex items-center gap-1">
                    <span>Clinical Overview</span>
                    <Icons.ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                  
                  {service.duration && (
                    <span className="text-slate-400 font-mono font-medium flex items-center gap-1">
                      <Icons.Clock className="w-3.5 h-3.5" />
                      {service.duration}
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Modal: Comprehensive Treatment Overview */}
        {activeModalService && (
          <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
            {/* Backdrop overlay */}
            <div 
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity" 
              onClick={() => setActiveModalService(null)} 
            />

            {/* Container */}
            <div className="flex min-h-full items-center justify-center p-4 sm:p-6 lg:p-8">
              <div className="relative w-full max-w-2xl transform overflow-hidden rounded-2xl bg-white p-6 sm:p-8 shadow-2xl border border-slate-100 transition-all">
                
                {/* Close Button */}
                <button
                  onClick={() => setActiveModalService(null)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-50 rounded-full transition-all focus:outline-none"
                  aria-label="Close dialog"
                >
                  <Icons.X className="w-5.5 h-5.5" />
                </button>

                {/* Modal Title Block */}
                <div className="flex items-center gap-4 border-b border-slate-100 pb-5">
                  <div className="p-3 bg-brand-50 text-brand-600 rounded-xl shrink-0">
                    {getServiceIcon(activeModalService.icon)}
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-brand-650">Clinical Treatment Specs</span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                      {activeModalService.title}
                    </h3>
                  </div>
                </div>

                {/* Modal Content Details */}
                <div className="py-6 space-y-6">
                  {/* Detailed Description */}
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Procedural Description & Scope</h4>
                    <p className="text-slate-650 text-sm sm:text-base leading-relaxed">
                      {activeModalService.longDescription || activeModalService.description}
                    </p>
                  </div>

                  {/* Highlights Bullet List */}
                  {activeModalService.highlights && activeModalService.highlights.length > 0 && (
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Clinical Advantage & Standards</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {activeModalService.highlights.map((highlight, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                            <Icons.CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Static Quality Standards Banner inside Modal */}
                  <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-medium text-slate-600">
                    <span className="flex items-center gap-1.5 font-semibold text-slate-800">
                      <Icons.ShieldAlert className="w-4.5 h-4.5 text-brand-500 shrink-0" />
                      <span>Class-B Dry Vacuum Sterilizer Pouched Equipment</span>
                    </span>
                    {activeModalService.duration && (
                      <span className="font-mono bg-white border px-2.5 py-1 rounded-md text-slate-500">
                        Est. Duration: {activeModalService.duration}
                      </span>
                    )}
                  </div>
                </div>

                {/* Modal Action CTA Buttons */}
                <div className="border-t border-slate-50 pt-5 flex flex-col sm:flex-row justify-end gap-3.5">
                  <button
                    onClick={() => setActiveModalService(null)}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-lg border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors"
                  >
                    Close Overview
                  </button>
                  <a
                    href={getWhatsAppMessageUrl(activeModalService.title)}
                    target="_blank"
                    rel="noreferrer"
                    id="modal-whatsapp-cta"
                    className="w-full sm:w-auto px-5 py-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-center rounded-lg shadow-md shadow-emerald-500/10 hover:shadow-lg hover:shadow-emerald-500/25 text-sm flex items-center justify-center gap-2 transition-all"
                  >
                    <Icons.MessageSquare className="w-4 h-4 fill-white" />
                    <span>Inquire on WhatsApp</span>
                  </a>
                </div>

              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import * as Icons from 'lucide-react';
import { SPECIALTIES } from '../data';
import { Category } from '../types';

export default function Categories() {
  
  // Dynamic icon component helper to bind strings securely to components
  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'ShieldAlert': return <Icons.ShieldAlert className="w-6 h-6" />;
      case 'Layers': return <Icons.Layers className="w-6 h-6" />;
      case 'Sparkles': return <Icons.Sparkles className="w-6 h-6" />;
      case 'Activity': return <Icons.Activity className="w-6 h-6" />;
      case 'Users': return <Icons.Users className="w-6 h-6" />;
      default: return <Icons.PlusCircle className="w-6 h-6" />;
    }
  };

  return (
    <section className="py-20 bg-brand-50/50 border-y border-brand-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-brand-650 uppercase tracking-widest block mb-2">
            Clinical Classifications
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Specialized Care Divisions
          </h2>
          <p className="text-slate-600 mt-3 text-sm sm:text-base">
            Auroma operates with complete vertical departments, ensuring specialist MDS guidance across each clinical requirement.
          </p>
          <div className="w-12 h-1 bg-brand-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SPECIALTIES.map((category: Category) => (
            <div
              key={category.id}
              className="group bg-white rounded-2xl p-6.5 border border-slate-100 shadow-xs hover:shadow-xl hover:border-brand-200 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Icon wrapper */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                  category.id === 'oral-cancer-screening' 
                    ? 'bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white' 
                    : 'bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white'
                }`}>
                  {getIconComponent(category.icon)}
                </div>

                {/* Specialty Name */}
                <h3 className="font-display text-lg font-bold text-slate-950 mt-5 group-hover:text-brand-700 transition-colors">
                  {category.name}
                </h3>

                {/* Specialty Description */}
                <p className="text-slate-600 text-sm mt-3 leading-relaxed">
                  {category.description}
                </p>
              </div>

              {/* Decorative clinical counter */}
              <div className="mt-6 pt-4 border-t border-slate-50 flex justify-between items-center text-xs text-slate-400">
                <span className="font-mono text-[10px] uppercase tracking-widest bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-semibold">
                  Department Certified
                </span>
                <span className="font-medium text-slate-500">
                  {category.treatmentCount} core procedures
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

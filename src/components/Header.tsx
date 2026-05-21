/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Phone, Calendar, Menu, X, Shield, Clock, Heart } from 'lucide-react';
import { CLINIC_INFO } from '../data';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 90; // Header height offset
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const menuItems = [
    { label: "Overview", id: "about" },
    { label: "Dental Care", id: "services" },
    { label: "Oral Cancer Screening", id: "cancer-detection" },
    { label: "Our Specialists", id: "doctors" },
    { label: "Smile Gallery", id: "gallery" },
    { label: "FAQs", id: "faqs" },
    { label: "Contact Us", id: "contact" }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Professional Banner */}
      <div className="bg-brand-900 border-b border-brand-800 text-brand-100 text-xs py-2 px-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-glow-blue">
              <Shield className="w-3.5 h-3.5 text-teal-brand-500 animate-pulse" />
              <span>Diagnostic MDS Surgeons</span>
            </span>
            <span className="hidden md:inline text-brand-400">|</span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Karelibaug Clinic Active • Class-B Sterilization</span>
            </span>
          </div>
          <div className="flex items-center gap-4 text-brand-300">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-brand-400" />
              <span>10 AM - 1:30 PM & 5 PM - 8:30 PM</span>
            </span>
            <span>•</span>
            <a href={`tel:${CLINIC_INFO.phone}`} className="hover:text-brand-100 transition-colors flex items-center gap-1 font-semibold">
              <Phone className="w-3 h-3 text-brand-400" />
              <span>{CLINIC_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Glassmorphic Header */}
      <nav className={`w-full transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 shadow-md border-b border-slate-100 py-3 backdrop-blur-md' 
          : 'bg-white/80 border-b border-transparent py-4 backdrop-blur-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo Brand Block */}
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="flex items-center gap-3 group"
            >
              <div id="clinic-logo-id" className="w-10 h-10 rounded-xl bg-brand-500 flex items-center justify-center text-white shadow-md shadow-brand-500/20 group-hover:bg-brand-600 transition-all duration-300">
                <Heart className="w-5.5 h-5.5 fill-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-lg leading-tight text-slate-900 group-hover:text-brand-600 transition-colors">
                  AUROMA
                </span>
                <span className="text-[10px] uppercase tracking-widest font-semibold text-brand-600 leading-none">
                  Dental & Oral Cancer Care
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-6">
              <div className="flex items-center gap-1.5 xl:gap-2">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="px-3 py-2 rounded-lg text-sm font-medium text-slate-650 hover:text-brand-600 hover:bg-slate-50 transition-all cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              
              {/* Call-to-actions */}
              <div className="flex items-center gap-3 pl-2 border-l border-slate-200">
                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  id="header-call-btn"
                  className="px-3.5 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:text-brand-600 hover:border-brand-300 hover:bg-brand-50/50 text-sm font-semibold transition-all duration-300 flex items-center gap-1.5"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Clinic</span>
                </a>
                <button
                  onClick={() => scrollToSection('contact')}
                  id="header-book-btn"
                  className="px-4 py-2 bg-brand-600 text-white hover:bg-brand-700 font-semibold text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 shadow-sm shadow-brand-500/10 hover:shadow-md transition-all duration-300 flex items-center gap-1.5 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Appointment</span>
                </button>
              </div>
            </div>

            {/* Mobile burger toggle */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                id="mobile-menu-toggle"
                className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-all focus:outline-none"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? 'max-h-[500px] border-t border-slate-100 mt-2 py-4' : 'max-h-0'
        } bg-white px-4 sm:px-6`}>
          <div className="flex flex-col gap-1.5 pb-4">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="w-full text-left px-4 py-2.5 rounded-lg text-base font-medium text-slate-700 hover:text-brand-600 hover:bg-brand-50 transition-all cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 flex flex-col sm:flex-row gap-2 border-t border-slate-100 mt-2 px-2">
              <a
                href={`tel:${CLINIC_INFO.phone}`}
                id="mobile-drawer-call"
                className="w-full py-2.5 rounded-lg border border-slate-200 text-slate-700 text-center font-semibold text-sm flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Call Clinic</span>
              </a>
              <button
                onClick={() => scrollToSection('contact')}
                id="mobile-drawer-book"
                className="w-full py-2.5 rounded-lg bg-brand-600 text-white text-center font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

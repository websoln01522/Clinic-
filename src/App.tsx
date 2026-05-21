/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Categories from './components/Categories';
import Services from './components/Services';
import CancerSpecialty from './components/CancerSpecialty';
import SmileGallery from './components/SmileGallery';
import Doctors from './components/Doctors';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  
  const handleScrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      const offset = 95; // Header offset
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = contactSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div id="clinic-root" className="min-h-screen bg-slate-50 flex flex-col justify-between selection:bg-brand-100 selection:text-brand-900">
      {/* Dynamic Header */}
      <Header />

      {/* Main Clinical Sections Stack */}
      <main className="flex-1">
        
        {/* Section 1: Hero Banner */}
        <Hero onBookClick={handleScrollToContact} />

        {/* Section 2: Clinic Overview & Details */}
        <About />

        {/* Section 3: Specialty Categories */}
        <Categories />

        {/* Section 4: Main Services Grid */}
        <Services />

        {/* Section 5: Specialized Oral Cancer Screenings */}
        <CancerSpecialty />

        {/* Section 6: Before & After Smile comparators */}
        <SmileGallery />

        {/* Section 7: Surgeon Profiles (Dr. Arpan & Dr. Priya Shah) */}
        <Doctors />

        {/* Section 8: Uncompromising Standards Verification */}
        <WhyChooseUs />

        {/* Section 9: Virtual Clinic Tour & Equipment */}
        <Gallery />

        {/* Section 10: Verified Google reviews */}
        <Testimonials />

        {/* Section 11: Patient FAQs accordion */}
        <FAQ />

        {/* Section 12: Integrated Timings & Contact mapping */}
        <Contact />

      </main>

      {/* Licensing compliance medical footer */}
      <Footer />
    </div>
  );
}


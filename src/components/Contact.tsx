/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Phone, Calendar, MessageSquare, MapPin, Clock, Mail, ShieldCheck, Check } from 'lucide-react';
import { CLINIC_INFO } from '../data';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    specialty: 'Dental Consultation',
    timing: 'Morning (10:00 AM - 01:30 PM)',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [bookingTicket, setBookingTicket] = useState('');

  const specialtiesList = [
    "Dental Consultation",
    "Oral Cancer Detection & Screening",
    "Root Canal Treatment",
    "Dental Implants Consultation",
    "Smile Designing & Esthetics",
    "Ceramic Crowns & Bridges",
    "Laser Dentistry",
    "Teeth Whitening",
    "Tooth Extraction",
    "Dentures Setup"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Please enter a valid Name and Mobile Number to generate the trial clinical token.");
      return;
    }

    // Generate a beautiful clinic registration token code prefix
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const ticketCode = `AUR-${randomNum}`;
    
    setBookingTicket(ticketCode);
    setIsSubmitted(true);
  };

  const getWhatsAppBookingSummaryUrl = () => {
    const summaryText = `Hello Auroma Dental Clinic. My Booking Ticket ID is: ${bookingTicket}. I have requested an appointment via your website Form:\n\n• Name: ${formData.name}\n• Mobile: ${formData.phone}\n• Service: ${formData.specialty}\n• Preference: ${formData.timing}\n• Message: ${formData.message || 'N/A'}\n\nPlease confirm my slot.`;
    return `https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent(summaryText)}`;
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-brand-650 uppercase tracking-widest block mb-2">
            Schedule a Visit
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Clinic Contact & Appointments
          </h2>
          <p className="text-slate-655 mt-3 text-sm sm:text-base">
            Request your diagnostic slot or submit a general dental care question. Our diagnostic desk operates round the clock on critical oncological feedback.
          </p>
          <div className="w-12 h-1 bg-brand-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Dashboard Grid split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Block: Contact Details & Timings Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            
            {/* Quick Contact triggers */}
            <div className="bg-brand-50/40 border border-brand-100 rounded-2xl p-6.5 space-y-5.5">
              <h3 className="font-display text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <MapPin className="w-5.5 h-5.5 text-brand-600" />
                <span>Karelibaug Headquarters</span>
              </h3>

              {/* Physical location */}
              <div className="flex items-start gap-3.5 text-xs sm:text-sm">
                <MapPin className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                <div className="text-slate-700">
                  <p className="font-bold text-slate-900">Auroma Dental Clinic</p>
                  <p className="leading-relaxed mt-0.5">{CLINIC_INFO.location}</p>
                  <p className="text-brand-700 font-bold text-[11px] mt-1 uppercase tracking-wider">Landmark: {CLINIC_INFO.landmark}</p>
                </div>
              </div>

              {/* Patient Hotlines */}
              <div className="flex items-start gap-3.5 text-xs sm:text-sm">
                <Phone className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                <div className="text-slate-700">
                  <p className="font-bold text-slate-900">Patient Helpline</p>
                  <a href={`tel:${CLINIC_INFO.phone}`} className="leading-relaxed mt-0.5 text-brand-600 hover:underline font-semibold block">{CLINIC_INFO.phone}</a>
                </div>
              </div>

              {/* Clinic email */}
              <div className="flex items-start gap-3.5 text-xs sm:text-sm">
                <Mail className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                <div className="text-slate-100/10">
                  <p className="font-bold text-slate-900">Clinic Email</p>
                  <a href={`mailto:${CLINIC_INFO.email}`} className="text-slate-600 font-medium hover:underline block">{CLINIC_INFO.email}</a>
                </div>
              </div>
            </div>

            {/* Operating Timings Cards */}
            <div className="bg-slate-50 border border-slate-105 rounded-2xl p-6.5">
              <h3 className="font-display text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Clock className="w-5.5 h-5.5 text-brand-600" />
                <span>Operating Clinical Timings</span>
              </h3>

              <div className="space-y-3.5">
                {CLINIC_INFO.timings.map((t, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs sm:text-sm border-b border-slate-200/50 pb-2.5 last:pb-0 last:border-b-0">
                    <span className="font-bold text-slate-750">{t.day}</span>
                    <span className="font-mono text-brand-700 font-bold">{t.time}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-4 p-3.5 bg-brand-50/50 rounded-xl border border-brand-100 flex items-start gap-2.5 text-xs text-brand-900">
                <ShieldCheck className="w-5 h-5 text-brand-600 shrink-0" />
                <span>All appointments with Dr. Arpan Shah during evening slots are structured with a dedicated diagnostics review window.</span>
              </div>
            </div>

            {/* Emergency Mobile call buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={`tel:${CLINIC_INFO.phone}`}
                id="contact-call-now"
                className="flex-1 py-3 border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-350 text-slate-800 font-bold text-sm rounded-xl flex items-center justify-center gap-2 transition-all text-center"
              >
                <Phone className="w-4 h-4 text-brand-600" />
                <span>Call Clinic Desk</span>
              </a>
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=Hello%20Auroma%20Clinic,%20I'd%20like%20to%20request%20an%20urgent%20appointment.`}
                target="_blank"
                rel="noreferrer"
                id="contact-whatsapp-now"
                className="flex-1 py-3 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 transition-all shadow-md text-center"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                <span>Chat via WhatsApp</span>
              </a>
            </div>

          </div>

          {/* Right Block: Working Interactive Booking Form Panel */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50 border border-slate-105 rounded-3xl p-6 sm:p-8 shadow-xl">
              
              {/* Form Success State Screen */}
              {isSubmitted ? (
                <div className="text-center py-10 space-y-6">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 border-2 border-emerald-500 flex items-center justify-center text-emerald-600 mx-auto">
                    <Check className="w-10 h-10 stroke-[3]" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-bold text-slate-900 uppercase tracking-tight">Provisional Request Standardized</h3>
                    <p className="text-slate-600 text-sm max-w-md mx-auto">
                      Thank you <span className="font-extrabold text-slate-800">{formData.name}</span>. Your details have been parsed, and we have reserved a tentative screening token for you.
                    </p>
                  </div>

                  {/* Token presentation slip */}
                  <div className="bg-white border rounded-xl p-5 max-w-sm mx-auto shadow-sm space-y-3.5">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 font-mono block">Auroma Appointment Slip</span>
                    <p className="font-mono text-3xl font-black text-brand-700 tracking-wider">
                      {bookingTicket}
                    </p>
                    <div className="text-left text-xs text-slate-600 border-t border-slate-100 pt-3 space-y-1.5">
                      <p>• <span className="font-bold">Patient:</span> {formData.name}</p>
                      <p>• <span className="font-bold">Contact:</span> {formData.phone}</p>
                      <p>• <span className="font-bold">Target specialty:</span> {formData.specialty}</p>
                      <p>• <span className="font-bold">Preference slot:</span> {formData.timing}</p>
                    </div>
                  </div>

                  {/* Submit ticket summary directly to WhatsApp for automated approval */}
                  <div className="space-y-3">
                    <a
                      href={getWhatsAppBookingSummaryUrl()}
                      target="_blank"
                      rel="noreferrer"
                      id="success-whatsapp-token"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold rounded-xl shadow-lg transition-all text-sm cursor-pointer"
                    >
                      <MessageSquare className="w-5 h-5 fill-white" />
                      <span>Forward Ticket Code to WhatsApp</span>
                    </a>
                    
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: '',
                          phone: '',
                          email: '',
                          specialty: 'Dental Consultation',
                          timing: 'Morning (10:00 AM - 01:30 PM)',
                          message: ''
                        });
                      }}
                      className="block text-xs font-bold text-brand-600 mx-auto hover:underline cursor-pointer"
                    >
                      Create a New Appointment Request
                    </button>
                  </div>

                </div>
              ) : (
                /* The Standard Input form */
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="font-display text-xl font-bold text-slate-900 mb-1">
                    Clinical Inquiry Desk
                  </h3>
                  <p className="text-slate-500 text-xs mb-4 leading-relaxed">
                    Submit your basic profile details below. Our care coordinaton desk will review other medical charts and contact you within 2 business hours.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="name" className="text-xs font-bold text-slate-700 uppercase tracking-widest">
                        Your Full Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Shalesh Patel"
                        className="p-3 bg-white border border-slate-250 text-slate-900 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                      />
                    </div>

                    {/* Mobile */}
                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="phone" className="text-xs font-bold text-slate-700 uppercase tracking-widest">
                        Mobile Number <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        id="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g. +91 98250 XXXXX"
                        className="p-3 bg-white border border-slate-250 text-slate-900 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email */}
                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="email" className="text-xs font-bold text-slate-700 uppercase tracking-widest">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. help@example.com"
                        className="p-3 bg-white border border-slate-250 text-slate-900 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                      />
                    </div>

                    {/* Specialty selection */}
                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="specialty" className="text-xs font-bold text-slate-700 uppercase tracking-widest">
                        Required Specialty
                      </label>
                      <select
                        name="specialty"
                        id="specialty"
                        value={formData.specialty}
                        onChange={handleInputChange}
                        className="p-3 bg-white border border-slate-250 text-slate-900 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                      >
                        {specialtiesList.map((spec, i) => (
                          <option key={i} value={spec}>{spec}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Timing selection */}
                  <div className="flex flex-col space-y-1.5">
                    <label htmlFor="timing" className="text-xs font-bold text-slate-700 uppercase tracking-widest">
                      Preferred Session Slot
                    </label>
                    <select
                      name="timing"
                      id="timing"
                      value={formData.timing}
                      onChange={handleInputChange}
                      className="p-3 bg-white border border-slate-250 text-slate-900 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                    >
                      <option value="Morning (10:00 AM - 01:30 PM)">Morning Session (10:00 AM - 01:30 PM)</option>
                      <option value="Evening (05:00 PM - 08:30 PM)">Evening Session (05:00 PM - 08:30 PM)</option>
                    </select>
                  </div>

                  {/* Short query message notes */}
                  <div className="flex flex-col space-y-1.5">
                    <label htmlFor="message" className="text-xs font-bold text-slate-700 uppercase tracking-widest">
                      Symptom Note or Clinical Question
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="e.g. Suffering from local ulcers for 10 days / require ceramic crown estimate..."
                      className="p-3 bg-white border border-slate-250 text-slate-900 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>

                  {/* Checkbox medical consent */}
                  <div className="flex items-start gap-2.5 pt-1.5">
                    <input type="checkbox" required id="consent" className="mt-1 accent-brand-600 rounded" />
                    <label htmlFor="consent" className="text-slate-500 text-[11px] leading-relaxed select-none">
                      I authorize Auroma clinical coordinators to record these parameters securely for provisional ticket booking under HIPAA rules.
                    </label>
                  </div>

                  {/* Form Submission Button */}
                  <button
                    type="submit"
                    id="contact-form-submit"
                    className="w-full py-4.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm tracking-wide rounded-xl shadow-lg transition-all cursor-pointer text-center"
                  >
                    Generate Clinical Scheduling Token
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>

        {/* Embedded Interactive Google Maps Panel */}
        <div className="mt-16 rounded-3xl overflow-hidden shadow-xl border border-slate-100 h-96 bg-slate-100 relative">
          <iframe
            src={CLINIC_INFO.googleMapsEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Auroma Karelibaug Clinic Entrance Route"
            id="google-maps-iframe"
            className="absolute inset-0 w-full h-full"
          />
        </div>

      </div>
    </section>
  );
}

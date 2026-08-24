import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  MessageCircle, 
  Clock, 
  Instagram, 
  Sparkles, 
  Navigation, 
  CheckCircle2, 
  Calendar,
  Send
} from 'lucide-react';
import { BRAND_CONFIG, createWhatsAppUrl } from '../utils/whatsapp';

export const ShowroomSection: React.FC = () => {
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [selectedService, setSelectedService] = useState('Wedding / Owambe Bespoke Agbada');

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `👑 *SPENCER CLOTHINGS - SHOWROOM INQUIRY*

• *Client Name:* ${inquiryName || 'Valued Guest'}
• *Phone:* ${inquiryPhone || 'N/A'}
• *Interested In:* ${selectedService}
• *Message / Question:* ${inquiryMessage || 'I would like to schedule a fitting appointment at the Abeokuta showroom.'}

Please confirm your showroom availability.`;

    const url = createWhatsAppUrl(text);
    window.open(url, '_blank');
  };

  return (
    <section id="showroom" className="py-24 px-4 sm:px-6 lg:px-8 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-xs text-[#D4AF37] uppercase font-bold tracking-widest shadow-sm">
            <MapPin className="w-3.5 h-3.5" />
            <span>Abeokuta Flagship Atelier</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-serif">
            Visit Our Showroom in Abeokuta
          </h2>

          <p className="text-base sm:text-lg text-white/70 font-light max-w-2xl mx-auto leading-relaxed">
            Experience luxury fabrics in person, get professionally measured by our master tailor, or discuss bespoke commissions over traditional African tea.
          </p>
        </div>

        {/* Showroom Cards & Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Physical Location Card & Fast Actions */}
          <div className="lg:col-span-6 flex flex-col justify-between p-6 sm:p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl space-y-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#D4AF37] block">
                    Physical Address
                  </span>
                  <h3 className="text-lg sm:text-2xl font-bold text-white font-serif mt-0.5">
                    Spencer Clothings Atelier
                  </h3>
                </div>
                <span className="w-3 h-3 rounded-full bg-[#10b981] animate-ping" />
              </div>

              {/* Exact Address Box */}
              <div className="p-5 rounded-2xl bg-black/40 backdrop-blur-md border border-white/10 space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-white/50 block font-medium">Location Landmark</span>
                    <p className="text-sm sm:text-base font-semibold text-white leading-snug">
                      {BRAND_CONFIG.address}
                    </p>
                    <span className="text-xs text-[#D4AF37] mt-1 block font-bold uppercase tracking-wider">
                      Abeokuta, Ogun State, Nigeria
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-white/80">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Navigation className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Camp Axis (Near FUNAAB Road)</span>
                  </span>
                  <a
                    href="https://maps.google.com/?q=Camp+Abeokuta+Ogun+State"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#D4AF37] hover:underline font-bold uppercase tracking-wider"
                  >
                    Open in Maps →
                  </a>
                </div>
              </div>

              {/* Phone & WhatsApp Quick Connect */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Dial Hotline */}
                <a
                  id="showroom-direct-call-link"
                  href={BRAND_CONFIG.phoneCall}
                  className="p-4 rounded-2xl bg-black/40 backdrop-blur-md hover:bg-white/10 border border-white/10 hover:border-[#D4AF37]/50 transition-all flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/10 group-hover:bg-[#D4AF37] text-[#D4AF37] group-hover:text-black transition-all flex items-center justify-center shrink-0 border border-white/10">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-white/50 block font-medium">Direct Phone Line</span>
                    <span className="text-xs sm:text-sm font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                      {BRAND_CONFIG.phoneDisplay}
                    </span>
                  </div>
                </a>

                {/* WhatsApp Chat */}
                <a
                  id="showroom-direct-wa-link"
                  href={`https://wa.me/${BRAND_CONFIG.whatsappRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-black/40 backdrop-blur-md hover:bg-white/10 border border-white/10 hover:border-[#25D366]/50 transition-all flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#25D366] text-black flex items-center justify-center shrink-0 shadow-md">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-white/50 block font-medium">Official WhatsApp</span>
                    <span className="text-xs sm:text-sm font-bold text-white group-hover:text-[#25D366] transition-colors">
                      +234 703 557 6669
                    </span>
                  </div>
                </a>
              </div>

              {/* Working Hours & Socials */}
              <div className="p-5 rounded-2xl bg-black/40 backdrop-blur-md border border-white/10 space-y-3">
                <div className="flex items-center gap-2.5 text-xs text-white/80">
                  <Clock className="w-4 h-4 text-[#D4AF37]" />
                  <span>
                    <strong className="text-white">Hours:</strong> {BRAND_CONFIG.workingHours}
                  </span>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-white/50">Social Media:</span>
                  <div className="flex items-center gap-3">
                    <a
                      id="showroom-ig-link"
                      href={BRAND_CONFIG.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/80 hover:text-[#D4AF37] flex items-center gap-1 font-medium transition-colors"
                    >
                      <Instagram className="w-3.5 h-3.5" />
                      <span>{BRAND_CONFIG.instagramHandle}</span>
                    </a>
                    <span className="text-white/20">|</span>
                    <a
                      id="showroom-tiktok-link"
                      href={BRAND_CONFIG.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/80 hover:text-[#D4AF37] font-medium transition-colors"
                    >
                      <span>TikTok: {BRAND_CONFIG.tiktokHandle}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Abeokuta Pickup & Nationwide Dispatch Guarantee */}
            <div className="flex items-center gap-2 text-xs text-[#34d399] bg-[#34d399]/10 backdrop-blur-md p-3.5 rounded-2xl border border-[#34d399]/20">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span className="font-medium">Prompt Nationwide & International Courier Dispatches via DHL/GIG</span>
            </div>
          </div>

          {/* Right Column: Direct Appointment / Fitting Booking Form */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col justify-between space-y-6">
            <div>
              <div className="border-b border-white/10 pb-4 mb-5">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#D4AF37] block">
                  Bespoke Consultation
                </span>
                <h3 className="text-lg sm:text-2xl font-bold text-white font-serif mt-0.5">
                  Book an In-Person Fitting or Remote Inquiry
                </h3>
              </div>

              <form onSubmit={handleInquirySubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-white/80 block mb-1 uppercase tracking-wider">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Chief Adeleke"
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-white/80 block mb-1 uppercase tracking-wider">
                    Your Phone / WhatsApp Line
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 0812 345 6789"
                    value={inquiryPhone}
                    onChange={(e) => setInquiryPhone(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-white/80 block mb-1 uppercase tracking-wider">
                    Service / Garment Required
                  </label>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  >
                    <option value="Royal Agbada Bespoke Fitting">Royal Agbada Bespoke Fitting</option>
                    <option value="Senator Suit Executive Fitting">Senator Suit Executive Fitting</option>
                    <option value="Groomsmen / Wedding Party Ensemble">Groomsmen / Wedding Party Ensemble</option>
                    <option value="Dansiki / Ankara Casual Luxe">Dansiki / Ankara Casual Luxe</option>
                    <option value="Handwoven Yoruba Fila Cap Selection">Handwoven Yoruba Fila Cap Selection</option>
                    <option value="Fabric Consultation & Swatches">Fabric Consultation & Swatches</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-white/80 block mb-1 uppercase tracking-wider">
                    Message / Preferred Date
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your upcoming event or specific fabric request..."
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 shadow-xl transition-all cursor-pointer transform hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-4 h-4 text-black" />
                  <span>Send Consultation Request to WhatsApp</span>
                </button>
              </form>
            </div>

            <p className="text-[11px] text-white/50 text-center pt-2">
              Our Abeokuta master tailor responds swiftly within business hours.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

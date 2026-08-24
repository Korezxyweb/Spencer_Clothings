import React from 'react';
import { 
  Ruler, 
  MessageCircle, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  Phone
} from 'lucide-react';
import { BRAND_CONFIG, getGeneralConsultationWhatsAppUrl } from '../utils/whatsapp';
import heroAgbadaImg from '../assets/images/hero_luxury_agbada_1787596674064.jpg';

interface HeroProps {
  onOpenMeasurementModal: () => void;
  onExploreCatalog: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenMeasurementModal,
  onExploreCatalog,
}) => {
  return (
    <section id="hero" className="relative overflow-hidden pt-8 pb-16 lg:py-24">
      {/* Background Subtle Motifs */}
      <div className="absolute inset-0 subtle-african-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-10 right-1/4 w-96 h-96 bg-[#065F46]/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#1E1B4B]/35 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Hero Typography & CTAs */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
            {/* Royal Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/15 shadow-md text-xs text-white">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="font-bold text-[#D4AF37] uppercase tracking-widest text-[11px]">
                Bespoke African Royalty
              </span>
              <span className="text-white/30 hidden sm:inline">•</span>
              <span className="text-white/70 hidden sm:inline">Abeokuta, Ogun State</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12] font-serif">
              Sovereign Sartorial Craft for the{' '}
              <span className="gold-gradient-text block sm:inline italic">
                Distinguished African Gentleman
              </span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
              Welcome to <strong className="text-white font-medium">SPENCER CLOTHINGS</strong>. Handcrafting majestic Royal Agbada, sharp Senator suits, authentic Yoruba Fila caps, and contemporary co-ords. Precision-measured and tailored at our Abeokuta atelier.
            </p>

            {/* Starting Price Highlights Banner */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 pb-1 max-w-xl mx-auto lg:mx-0">
              <div className="p-3 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-left hover:border-[#D4AF37]/40 transition-colors">
                <span className="text-[11px] uppercase tracking-wider text-white/60 block font-medium">Royal Agbada</span>
                <span className="text-xs sm:text-sm font-bold text-[#D4AF37]">From ₦100,000</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-left hover:border-[#D4AF37]/40 transition-colors">
                <span className="text-[11px] uppercase tracking-wider text-white/60 block font-medium">Senator Wear</span>
                <span className="text-xs sm:text-sm font-bold text-[#D4AF37]">From ₦50,000</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-left hover:border-[#D4AF37]/40 transition-colors">
                <span className="text-[11px] uppercase tracking-wider text-white/60 block font-medium">Ankara & Dansiki</span>
                <span className="text-xs sm:text-sm font-bold text-[#D4AF37]">From ₦25,000</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-left hover:border-[#D4AF37]/40 transition-colors">
                <span className="text-[11px] uppercase tracking-wider text-white/60 block font-medium">Yoruba Fila</span>
                <span className="text-xs sm:text-sm font-bold text-[#D4AF37]">From ₦5,000</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              {/* Book Measurement CTA */}
              <button
                id="hero-book-measurement-btn"
                onClick={onOpenMeasurementModal}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#D4AF37] hover:bg-yellow-500 text-black font-bold uppercase tracking-wider text-xs shadow-xl flex items-center justify-center gap-2.5 transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <Ruler className="w-4 h-4 text-black" />
                <span>Book a Measurement</span>
              </button>

              {/* Direct WhatsApp Order */}
              <a
                id="hero-whatsapp-order-btn"
                href={getGeneralConsultationWhatsAppUrl('Bespoke Tailoring Order')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold uppercase tracking-wider text-xs shadow-lg flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4 h-4 text-black" />
                <span>Order via WhatsApp</span>
              </a>

              {/* Explore Catalog */}
              <button
                id="hero-explore-catalog-btn"
                onClick={onExploreCatalog}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/10 backdrop-blur-md hover:bg-white/20 border border-white/20 text-white font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>View Catalog</span>
                <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
              </button>
            </div>

            {/* Trust Markers */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-3 text-left">
              <div className="flex items-start gap-2.5 p-2 rounded-xl bg-white/[0.02] border border-white/5">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-bold text-white block">100% Bespoke</span>
                  <span className="text-[11px] text-white/60">Custom tailored fit</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5 p-2 rounded-xl bg-white/[0.02] border border-white/5">
                <Clock className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-bold text-white block">Express Delivery</span>
                  <span className="text-[11px] text-white/60">Nigeria & Global</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5 p-2 rounded-xl bg-white/[0.02] border border-white/5">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-bold text-white block">Abeokuta Atelier</span>
                  <span className="text-[11px] text-white/60">Camp, Ogun State</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Asset Display */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer Golden Aura Glow */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-[#D4AF37] via-[#065F46] to-[#1E1B4B] rounded-3xl blur-xl opacity-50 transition duration-1000" />

              {/* Main Fashion Editorial Frame with Frosted Border */}
              <div className="relative rounded-2xl overflow-hidden border border-white/20 bg-white/5 backdrop-blur-xl shadow-2xl">
                <img
                  src={heroAgbadaImg}
                  alt="Spencer Clothings Royal Agbada and Yoruba Fila bespoke craftsmanship"
                  className="w-full h-[440px] sm:h-[520px] object-cover object-top hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />

                {/* Overlay Glass Badge */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-6 pt-16 backdrop-blur-[2px]">
                  <div className="flex items-end justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-[#D4AF37] block">
                        Featured Bespoke Masterpiece
                      </span>
                      <h3 className="text-lg font-bold text-white font-serif">
                        The Ooni Imperial Agbada
                      </h3>
                      <p className="text-xs text-white/70 mt-0.5">
                        Emerald Silk-Brocade with Hand-pleated Yoruba Fila
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-[10px] text-white/60 block font-medium">Starting from</span>
                      <span className="text-base font-extrabold text-[#D4AF37]">₦100,000</span>
                    </div>
                  </div>
                </div>

                {/* Floating Hotline Badge */}
                <a
                  id="hero-phone-floating-badge"
                  href={BRAND_CONFIG.phoneCall}
                  className="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-xs font-semibold text-white hover:text-[#D4AF37] flex items-center gap-1.5 shadow-lg transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{BRAND_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

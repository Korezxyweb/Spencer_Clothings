import React from 'react';
import { 
  Phone, 
  MessageCircle, 
  MapPin, 
  Instagram, 
  Ruler, 
  Crown, 
  Clock, 
  Heart,
  ChevronRight
} from 'lucide-react';
import { BRAND_CONFIG, getGeneralConsultationWhatsAppUrl } from '../utils/whatsapp';
import { ProductCategory } from '../types';

interface FooterProps {
  onSelectCategory: (category: ProductCategory) => void;
  onScrollToSection: (sectionId: string) => void;
  onOpenMeasurementModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onScrollToSection,
  onOpenMeasurementModal,
}) => {
  return (
    <footer className="bg-black/60 backdrop-blur-2xl border-t border-white/10 pt-20 pb-12 text-white/80 text-xs relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-white/10 backdrop-blur-md border border-[#D4AF37]/50 flex items-center justify-center shadow-lg shadow-[#D4AF37]/10">
                <span className="font-serif font-bold text-xl text-[#D4AF37]">S</span>
              </div>
              <div>
                <span className="font-serif text-xl font-bold tracking-[0.18em] text-white block">
                  SPENCER
                </span>
                <span className="text-[9px] tracking-[0.3em] text-[#D4AF37] uppercase block font-bold">
                  CLOTHINGS • ABEOKUTA
                </span>
              </div>
            </div>

            <p className="text-white/60 leading-relaxed text-xs max-w-sm font-light">
              Nigeria's premier bespoke fashion house in Abeokuta, Ogun State. Crafting bespoke Royal Agbada, Senator suits, authentic Yoruba Fila caps, and contemporary African menswear.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                id="footer-ig-link"
                href={BRAND_CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-2xl bg-white/5 hover:bg-[#D4AF37] text-white hover:text-black border border-white/10 hover:border-transparent transition-all shadow-md"
                aria-label="Follow Spencer Clothings on Instagram"
                title="Instagram: @spencer_clothings"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                id="footer-tiktok-link"
                href={BRAND_CONFIG.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-2xl bg-white/5 hover:bg-[#D4AF37] text-white hover:text-black border border-white/10 hover:border-transparent transition-all font-bold text-xs uppercase tracking-wider shadow-md"
                aria-label="Follow Spencer Clothings on TikTok"
                title="TikTok: @spencer.clothings"
              >
                <span>TikTok @spencer.clothings</span>
              </a>

              <a
                id="footer-whatsapp-link"
                href={getGeneralConsultationWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-2xl bg-[#25D366] text-black hover:bg-[#20bd5a] transition-all shadow-lg"
                aria-label="Chat on WhatsApp"
                title="WhatsApp: +234 703 557 6669"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Collections */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-serif">
              Core Collections
            </h4>
            <ul className="space-y-2.5">
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('royal_agbada');
                    onScrollToSection('catalog');
                  }}
                  className="text-white/70 hover:text-[#D4AF37] transition-colors flex items-center gap-1.5 cursor-pointer font-light"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Royal Agbada (From ₦100k)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('senator_wear');
                    onScrollToSection('catalog');
                  }}
                  className="text-white/70 hover:text-[#D4AF37] transition-colors flex items-center gap-1.5 cursor-pointer font-light"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Senator Wear (From ₦50k)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('ankara_designs');
                    onScrollToSection('catalog');
                  }}
                  className="text-white/70 hover:text-[#D4AF37] transition-colors flex items-center gap-1.5 cursor-pointer font-light"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Ankara Designs (From ₦25k)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('dansiki');
                    onScrollToSection('catalog');
                  }}
                  className="text-white/70 hover:text-[#D4AF37] transition-colors flex items-center gap-1.5 cursor-pointer font-light"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Dansiki Tunics (From ₦35k)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('twopiece_sets');
                    onScrollToSection('catalog');
                  }}
                  className="text-white/70 hover:text-[#D4AF37] transition-colors flex items-center gap-1.5 cursor-pointer font-light"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Two-Piece Co-ords (From ₦40k)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('yoruba_fila');
                    onScrollToSection('catalog');
                  }}
                  className="text-white/70 hover:text-[#D4AF37] transition-colors flex items-center gap-1.5 cursor-pointer font-light"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Yoruba Fila Caps (From ₦5k)</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Bespoke Services & Measurement */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-serif">
              Client Services
            </h4>
            <ul className="space-y-2.5">
              <li>
                <button
                  onClick={onOpenMeasurementModal}
                  className="hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer text-[#D4AF37] font-semibold"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Measurement Studio</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('customizer')}
                  className="text-white/70 hover:text-[#D4AF37] transition-colors flex items-center gap-1.5 cursor-pointer font-light"
                >
                  <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Virtual Tailor Studio</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('showroom')}
                  className="text-white/70 hover:text-[#D4AF37] transition-colors flex items-center gap-1.5 cursor-pointer font-light"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Showroom Fitting</span>
                </button>
              </li>
              <li>
                <a
                  href={getGeneralConsultationWhatsAppUrl('Wedding & Groomsmen Consultation')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-[#D4AF37] transition-colors flex items-center gap-1.5 font-light"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Groomsmen Packages</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-serif">
              Abeokuta Atelier
            </h4>
            <div className="space-y-3 text-white/70">
              <div className="flex items-start gap-2.5 font-light">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{BRAND_CONFIG.address}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a
                  id="footer-call-link"
                  href={BRAND_CONFIG.phoneCall}
                  className="text-white hover:text-[#D4AF37] font-semibold"
                >
                  {BRAND_CONFIG.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                <a
                  id="footer-wa-link"
                  href={`https://wa.me/${BRAND_CONFIG.whatsappRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#25D366] hover:underline font-semibold"
                >
                  +234 703 557 6669
                </a>
              </div>

              <div className="flex items-center gap-2.5 text-[11px] font-light">
                <Clock className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span>{BRAND_CONFIG.workingHours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-white/50 text-[11px]">
          <p>© {new Date().getFullYear()} SPENCER CLOTHINGS. All Rights Reserved. Abeokuta, Ogun State.</p>
          <div className="flex items-center gap-1.5 text-white/70">
            <span>Handcrafted with Yoruba sartorial excellence</span>
            <Heart className="w-3 h-3 text-[#D4AF37] fill-[#D4AF37] inline" />
          </div>
        </div>
      </div>
    </footer>
  );
};

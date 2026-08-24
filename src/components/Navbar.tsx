import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MessageCircle, 
  ShoppingBag, 
  Ruler, 
  Menu, 
  X, 
  MapPin, 
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { BRAND_CONFIG, getGeneralConsultationWhatsAppUrl } from '../utils/whatsapp';
import { ProductCategory } from '../types';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenMeasurementModal: () => void;
  onSelectCategory: (category: ProductCategory) => void;
  onScrollToSection: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenMeasurementModal,
  onSelectCategory,
  onScrollToSection,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string, category?: ProductCategory) => {
    setMobileMenuOpen(false);
    if (category) {
      onSelectCategory(category);
    }
    onScrollToSection(sectionId);
  };

  return (
    <>
      {/* Top Luxury Announcement Bar */}
      <div className="backdrop-blur-md bg-black/30 border-b border-white/10 text-xs py-2 px-4 text-[#e2d7c5] tracking-wider">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
            <span className="font-semibold text-[#D4AF37] uppercase tracking-wider text-[11px]">ABEOKUTA BESPOKE ATELIER:</span>
            <span className="text-white/60 hidden sm:inline text-xs">Opposite Dambold Fueling Station, Camp, Abeokuta</span>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium ml-auto">
            <a
              id="top-bar-phone-link"
              href={BRAND_CONFIG.phoneCall}
              className="flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors py-0.5 text-white/80"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Call: {BRAND_CONFIG.phoneDisplay}</span>
            </a>

            <span className="text-white/20">|</span>

            <a
              id="top-bar-whatsapp-link"
              href={getGeneralConsultationWhatsAppUrl('Direct Inquiry')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#25D366] transition-colors py-0.5 text-[#25D366]"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span className="hidden md:inline">WhatsApp Order</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'backdrop-blur-xl bg-black/50 border-b border-white/10 py-3 shadow-2xl'
            : 'backdrop-blur-md bg-black/20 border-b border-white/10 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo & Crest */}
            <button
              id="brand-logo-button"
              onClick={() => handleNavClick('hero')}
              className="flex items-center gap-3 text-left group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 backdrop-blur-md border border-[#D4AF37]/50 flex items-center justify-center shadow-lg group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37]/10 transition-all">
                <span className="font-serif font-bold text-lg text-[#D4AF37]">S</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg sm:text-xl font-bold tracking-widest text-[#D4AF37] font-serif group-hover:opacity-90 transition-opacity block">
                  SPENCER CLOTHINGS
                </span>
                <span className="text-[9px] tracking-[0.3em] uppercase text-white/60 block font-medium">
                  Abeokuta • Bespoke Excellence
                </span>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold tracking-wider uppercase">
              <button
                id="nav-link-catalog"
                onClick={() => handleNavClick('catalog', 'all')}
                className="text-white/80 hover:text-[#D4AF37] transition-colors cursor-pointer py-1"
              >
                Collections
              </button>
              <button
                id="nav-link-agbada"
                onClick={() => handleNavClick('catalog', 'royal_agbada')}
                className="text-white/80 hover:text-[#D4AF37] transition-colors cursor-pointer py-1 flex items-center gap-1.5"
              >
                <span>Royal Agbada</span>
                <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30">
                  Royal
                </span>
              </button>
              <button
                id="nav-link-senator"
                onClick={() => handleNavClick('catalog', 'senator_wear')}
                className="text-white/80 hover:text-[#D4AF37] transition-colors cursor-pointer py-1"
              >
                Senator Suits
              </button>
              <button
                id="nav-link-fila"
                onClick={() => handleNavClick('catalog', 'yoruba_fila')}
                className="text-white/80 hover:text-[#D4AF37] transition-colors cursor-pointer py-1"
              >
                Yoruba Fila
              </button>
              <button
                id="nav-link-customizer"
                onClick={() => handleNavClick('customizer')}
                className="text-white/80 hover:text-[#D4AF37] transition-colors cursor-pointer py-1 flex items-center gap-1"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Bespoke Studio</span>
              </button>
              <button
                id="nav-link-showroom"
                onClick={() => handleNavClick('showroom')}
                className="text-white/80 hover:text-[#D4AF37] transition-colors cursor-pointer py-1"
              >
                Atelier
              </button>
            </nav>

            {/* Header Action Buttons */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              {/* Measurement Studio CTA */}
              <button
                id="nav-measurement-cta"
                onClick={onOpenMeasurementModal}
                className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-xs font-bold uppercase tracking-wider text-white transition-all cursor-pointer shadow-sm"
              >
                <Ruler className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Book Measurement</span>
              </button>

              {/* Shopping Bag Drawer Button */}
              <button
                id="nav-cart-button"
                onClick={onOpenCart}
                className="relative p-2.5 rounded-lg bg-white/5 backdrop-blur-md hover:bg-white/15 border border-white/10 text-white hover:text-[#D4AF37] transition-all cursor-pointer"
                aria-label="View Shopping Bag"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#D4AF37] text-black text-[11px] font-bold flex items-center justify-center shadow-md animate-bounce">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Direct Call Button (Mobile & Desktop) */}
              <a
                id="nav-direct-call-btn"
                href={BRAND_CONFIG.phoneCall}
                className="bg-[#D4AF37] text-black px-4 py-2 rounded-full hover:bg-yellow-500 font-bold uppercase tracking-wider text-xs transition-colors flex items-center gap-1.5 shadow-sm"
                title={`Call ${BRAND_CONFIG.phoneDisplay}`}
              >
                <Phone className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Call Now</span>
              </a>

              {/* Mobile Menu Toggle */}
              <button
                id="nav-mobile-menu-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-lg bg-white/10 text-white hover:bg-white/20 lg:hidden border border-white/10"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-black/75 backdrop-blur-2xl border-b border-white/10 px-4 pt-3 pb-6 space-y-3 animate-in fade-in slide-in-from-top-4 duration-200">
            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                onClick={() => handleNavClick('catalog', 'all')}
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 backdrop-blur-md text-xs font-medium text-left border border-white/10 text-white"
              >
                <span>All Collections</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" />
              </button>
              <button
                onClick={() => handleNavClick('catalog', 'royal_agbada')}
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 backdrop-blur-md text-xs font-medium text-left border border-[#D4AF37]/40 text-[#D4AF37]"
              >
                <span>Royal Agbada</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => handleNavClick('catalog', 'senator_wear')}
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 backdrop-blur-md text-xs font-medium text-left border border-white/10 text-white"
              >
                <span>Senator Wear</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" />
              </button>
              <button
                onClick={() => handleNavClick('catalog', 'yoruba_fila')}
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 backdrop-blur-md text-xs font-medium text-left border border-white/10 text-white"
              >
                <span>Yoruba Fila</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" />
              </button>
              <button
                onClick={() => handleNavClick('catalog', 'dansiki')}
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 backdrop-blur-md text-xs font-medium text-left border border-white/10 text-white"
              >
                <span>Dansiki Tunics</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" />
              </button>
              <button
                onClick={() => handleNavClick('catalog', 'ankara_designs')}
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 backdrop-blur-md text-xs font-medium text-left border border-white/10 text-white"
              >
                <span>Ankara & Sets</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" />
              </button>
            </div>

            <div className="pt-2 space-y-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenMeasurementModal();
                }}
                className="w-full py-3 px-4 rounded-xl bg-[#D4AF37] text-black font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 shadow-lg"
              >
                <Ruler className="w-4 h-4" />
                <span>Book Bespoke Measurement</span>
              </button>

              <button
                onClick={() => handleNavClick('showroom')}
                className="w-full py-2.5 px-4 rounded-xl bg-white/5 backdrop-blur-md text-white font-medium text-xs flex items-center justify-center gap-2 border border-white/10"
              >
                <MapPin className="w-4 h-4 text-[#D4AF37]" />
                <span>Visit Showroom: Camp, Abeokuta</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

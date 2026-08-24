import React, { useState } from 'react';
import { MessageCircle, Phone, X } from 'lucide-react';
import { BRAND_CONFIG, getGeneralConsultationWhatsAppUrl } from '../utils/whatsapp';

export const WhatsAppFloatingButton: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <div className="fixed bottom-6 right-5 z-40 flex flex-col items-end gap-2">
      {/* Interactive Tooltip Card */}
      {showTooltip && (
        <div className="bg-[#141b27] border border-[#c99738]/40 text-[#f4ede4] p-3 rounded-2xl shadow-2xl max-w-xs flex items-start gap-2.5 animate-in fade-in slide-in-from-bottom-2 text-xs">
          <div className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse shrink-0 mt-1" />
          <div className="flex-1">
            <span className="font-bold text-[#c99738] block text-[11px] uppercase tracking-wider">
              Abeokuta Atelier Online
            </span>
            <p className="text-[#cbd5e1] text-[11px] leading-tight mt-0.5">
              Need custom measurements, fabric advice, or wedding group orders?
            </p>
          </div>
          <button
            onClick={() => setShowTooltip(false)}
            className="text-[#94a3b8] hover:text-white p-0.5 cursor-pointer"
            aria-label="Dismiss message"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Button Cluster */}
      <div className="flex items-center gap-2">
        {/* Quick Phone Hotline Button */}
        <a
          id="floating-phone-btn"
          href={BRAND_CONFIG.phoneCall}
          className="w-11 h-11 rounded-full bg-[#0c1017] hover:bg-[#1a2333] border border-[#c99738]/40 text-[#c99738] hover:text-[#f4ede4] flex items-center justify-center shadow-xl transition-all hover:scale-105"
          title={`Call ${BRAND_CONFIG.phoneDisplay}`}
        >
          <Phone className="w-4 h-4" />
        </a>

        {/* WhatsApp Master Button */}
        <a
          id="floating-whatsapp-btn"
          href={getGeneralConsultationWhatsAppUrl('Live Tailor Consultation')}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-[#0c1017] font-bold text-xs shadow-2xl flex items-center gap-2 transition-all hover:scale-105 group"
          title="Chat on WhatsApp"
        >
          <MessageCircle className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          <span className="hidden sm:inline font-semibold">WhatsApp Tailor</span>
        </a>
      </div>
    </div>
  );
};

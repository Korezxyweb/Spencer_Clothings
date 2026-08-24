import React from 'react';
import { Crown, Sparkles, Scissors, Gem, Award, CheckCircle2 } from 'lucide-react';
import { BRAND_CONFIG, getGeneralConsultationWhatsAppUrl } from '../utils/whatsapp';

export const CraftsmanshipSection: React.FC = () => {
  const pillars = [
    {
      icon: Scissors,
      title: 'Precision Bespoke Cut',
      description:
        'Every Agbada, Senator, and Dansiki is patterned individually to your anatomic proportions, ensuring an impeccable drape that commands respect.',
    },
    {
      icon: Gem,
      title: 'Imperial Fabrics & Aso-Oke',
      description:
        'Sourced from certified weavers and luxury mills: Heavyweight Swiss Damask, Super 150s Italian Wool blends, and authentic Yoruba Aso-Oke.',
    },
    {
      icon: Crown,
      title: 'Yoruba Royal Embroidery',
      description:
        'Intricate neckline filigree, corded rope motifs, and custom monarch emblems executed with both algorithmic precision and hand finishing.',
    },
    {
      icon: Award,
      title: 'Abeokuta Heritage Guarantee',
      description:
        'Rooted in the historic city of Abeokuta, our atelier blends timeless Yoruba tailoring traditions with sharp, cosmopolitan menswear aesthetics.',
    },
  ];

  return (
    <section className="py-20 border-y border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/15 text-xs text-[#D4AF37] mb-3 shadow-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="uppercase font-bold tracking-widest text-[11px]">The Spencer Standard</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight font-serif">
            Crafted for Men of Honor, Power & Taste
          </h2>
          <p className="text-sm sm:text-base text-white/70 mt-3 leading-relaxed">
            In African culture, clothing is not merely fabric; it is an announcement of nobility, character, and status. At Spencer Clothings, every stitch carries intentional artistry.
          </p>
        </div>

        {/* 4 Pillars Grid with Frosted Glass Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-[#D4AF37]/50 transition-all group hover:-translate-y-1 shadow-xl relative"
              >
                <div className="w-12 h-12 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-[#D4AF37] mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-white mb-2 font-serif">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bespoke Promise Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-white/5 backdrop-blur-2xl border border-white/15 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-1.5 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              Ready for an Owambe, Wedding, or Executive Appearance?
            </span>
            <h4 className="text-lg sm:text-xl font-extrabold text-white font-serif">
              Consult with our Master Tailor via WhatsApp or Phone
            </h4>
            <p className="text-xs text-white/70">
              Discuss your occasion date, fabric preferences, and custom sizing directly.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <a
              id="craftsmanship-call-button"
              href={BRAND_CONFIG.phoneCall}
              className="px-5 py-3 rounded-xl bg-white/10 backdrop-blur-md hover:bg-white/20 border border-white/20 text-xs font-bold uppercase tracking-wider text-white hover:text-[#D4AF37] transition-all cursor-pointer"
            >
              Call: {BRAND_CONFIG.phoneDisplay}
            </a>
            <a
              id="craftsmanship-whatsapp-button"
              href={getGeneralConsultationWhatsAppUrl('Tailor Consultation')}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold uppercase tracking-wider text-xs flex items-center gap-2 shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              <span>Chat with Tailor</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

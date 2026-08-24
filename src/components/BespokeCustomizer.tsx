import React, { useState } from 'react';
import { 
  Sparkles, 
  Crown, 
  Layers, 
  MessageCircle, 
  Check, 
  Scissors, 
  Palette, 
  ShieldCheck
} from 'lucide-react';
import { createWhatsAppUrl } from '../utils/whatsapp';

export const BespokeCustomizer: React.FC = () => {
  const [selectedStyle, setSelectedStyle] = useState({
    id: 'agbada',
    name: 'Royal 3-Piece Agbada',
    basePrice: 100000,
  });

  const [selectedFabric, setSelectedFabric] = useState({
    id: 'brocade',
    name: 'Heavyweight Swiss Damask Brocade',
    priceAdd: 20000,
    desc: 'Crisp structural drape with subtle royal sheen',
  });

  const [selectedColor, setSelectedColor] = useState({
    id: 'emerald',
    name: 'Royal Emerald Green & Gold',
    hex: '#064e3b',
  });

  const [selectedEmbroidery, setSelectedEmbroidery] = useState({
    id: 'imperial',
    name: 'Imperial Golden Filigree & Chain Stitch',
    priceAdd: 25000,
  });

  const [selectedFila, setSelectedFila] = useState({
    id: 'aso-oke',
    name: 'Handwoven Royal Aso-Oke Gobi Cap',
    priceAdd: 12000,
  });

  const styles = [
    { id: 'agbada', name: 'Royal 3-Piece Agbada', basePrice: 100000 },
    { id: 'senator', name: 'Executive Senator Wear', basePrice: 50000 },
    { id: 'dansiki', name: 'Heritage Dansiki Tunic', basePrice: 35000 },
    { id: 'twopiece', name: 'Contemporary Two-Piece Set', basePrice: 40000 },
    { id: 'ankara', name: 'Tailored Ankara Design', basePrice: 25000 },
  ];

  const fabrics = [
    { id: 'brocade', name: 'Heavyweight Swiss Damask Brocade', priceAdd: 20000, desc: 'Crisp structural drape with subtle royal sheen' },
    { id: 'cashmere', name: 'Super 150s Pure Cashmere Wool', priceAdd: 15000, desc: 'Ultra-soft, wrinkle-resistant luxury fall' },
    { id: 'aso-oke', name: 'Authentic Handwoven Aso-Oke', priceAdd: 30000, desc: 'Indigenous Yoruba textile woven with metallic gold' },
    { id: 'cotton-wax', name: 'High-Density Dutch Wax Cotton', priceAdd: 0, desc: 'Rich vibrant African geometric prints' },
  ];

  const colors = [
    { id: 'emerald', name: 'Royal Emerald & Gold', hex: '#064e3b' },
    { id: 'midnight', name: 'Midnight Obsidian Navy', hex: '#0f172a' },
    { id: 'ivory', name: 'Champagne Ivory Brocade', hex: '#fdfbf7' },
    { id: 'burgundy', name: 'Imperial Wine Burgundy', hex: '#881337' },
    { id: 'terracotta', name: 'Warm Terracotta Amber', hex: '#9a3412' },
  ];

  const embroideries = [
    { id: 'minimal', name: 'Clean Seam Piping & Minimalist', priceAdd: 0 },
    { id: 'classic', name: 'Classic Yoruba Geometric Yoke', priceAdd: 12000 },
    { id: 'imperial', name: 'Imperial Golden Filigree & Chain Stitch', priceAdd: 25000 },
  ];

  const filas = [
    { id: 'none', name: 'No Fila Cap Required', priceAdd: 0 },
    { id: 'classic-sanyan', name: 'Classic Structured Fila (+₦5,000)', priceAdd: 5000 },
    { id: 'aso-oke', name: 'Handwoven Royal Aso-Oke Gobi (+₦12,000)', priceAdd: 12000 },
    { id: 'abeti-aja', name: 'Traditional Abeti-Aja Dog-Eared (+₦9,500)', priceAdd: 9500 },
  ];

  const totalPrice =
    selectedStyle.basePrice +
    selectedFabric.priceAdd +
    selectedEmbroidery.priceAdd +
    selectedFila.priceAdd;

  const customOrderMessage = `👑 *SPENCER CLOTHINGS - BESPOKE STUDIO INQUIRY*

Hello Master Tailor, I have configured a custom bespoke attire on your online atelier:

• *Silhouette:* ${selectedStyle.name}
• *Fabric:* ${selectedFabric.name}
• *Color Tone:* ${selectedColor.name}
• *Embroidery:* ${selectedEmbroidery.name}
• *Matching Headwear:* ${selectedFila.name}
━━━━━━━━━━━━━━━━━━━━━
💰 *Estimated Bespoke Quote: ₦${totalPrice.toLocaleString()}*
━━━━━━━━━━━━━━━━━━━━━

Kindly advise on fabric swatch availability and schedule a fitting appointment at the Abeokuta atelier or via WhatsApp delivery.`;

  const customWaUrl = createWhatsAppUrl(customOrderMessage);

  return (
    <section id="customizer" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-white/10 scroll-mt-20">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/15 text-xs text-[#D4AF37] uppercase font-bold tracking-widest shadow-md">
            <Scissors className="w-3.5 h-3.5" />
            <span>Interactive Tailoring Studio</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight font-serif">
            Design Your Bespoke African Ensemble
          </h2>

          <p className="text-sm sm:text-base text-white/70">
            Select your preferred garment silhouette, royal fabric, embroidery complexity, and matching Yoruba headwear to generate an instant estimate.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Configuration Steps */}
          <div className="lg:col-span-8 space-y-6">
            {/* Step 1: Silhouette */}
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 space-y-3 shadow-lg">
              <label className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider block flex items-center gap-1.5">
                <Crown className="w-4 h-4" />
                <span>1. Select Silhouette & Garment Style</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {styles.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedStyle(s)}
                    className={`p-4 rounded-xl text-left border transition-all cursor-pointer flex items-center justify-between ${
                      selectedStyle.id === s.id
                        ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-white shadow-md'
                        : 'bg-black/40 backdrop-blur-md border-white/10 text-white/80 hover:border-white/30'
                    }`}
                  >
                    <div>
                      <span className="text-xs font-bold block">{s.name}</span>
                      <span className="text-[11px] text-white/60">Base from ₦{s.basePrice.toLocaleString()}</span>
                    </div>
                    {selectedStyle.id === s.id && (
                      <Check className="w-4 h-4 text-[#D4AF37]" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Fabric Material */}
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 space-y-3 shadow-lg">
              <label className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider block flex items-center gap-1.5">
                <Layers className="w-4 h-4" />
                <span>2. Select Luxury Fabric Grade</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {fabrics.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setSelectedFabric(f)}
                    className={`p-4 rounded-xl text-left border transition-all cursor-pointer flex items-center justify-between ${
                      selectedFabric.id === f.id
                        ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-white shadow-md'
                        : 'bg-black/40 backdrop-blur-md border-white/10 text-white/80 hover:border-white/30'
                    }`}
                  >
                    <div>
                      <span className="text-xs font-bold block">{f.name}</span>
                      <span className="text-[10px] text-white/60 line-clamp-1">{f.desc}</span>
                      {f.priceAdd > 0 && (
                        <span className="text-[10px] text-[#D4AF37] font-semibold block mt-0.5">+₦{f.priceAdd.toLocaleString()}</span>
                      )}
                    </div>
                    {selectedFabric.id === f.id && (
                      <Check className="w-4 h-4 text-[#D4AF37]" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Color Tone */}
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 space-y-3 shadow-lg">
              <label className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider block flex items-center gap-1.5">
                <Palette className="w-4 h-4" />
                <span>3. Select Primary Color Palette</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {colors.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setSelectedColor(c)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center gap-2.5 ${
                      selectedColor.id === c.id
                        ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-white'
                        : 'bg-black/40 backdrop-blur-md border-white/10 text-white/80 hover:border-white/30'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-white/30 shrink-0"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span className="text-xs font-medium truncate">{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Embroidery Complexity */}
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 space-y-3 shadow-lg">
              <label className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider block flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                <span>4. Select Embroidery Complexity</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {embroideries.map((emb) => (
                  <button
                    key={emb.id}
                    onClick={() => setSelectedEmbroidery(emb)}
                    className={`p-4 rounded-xl text-left border transition-all cursor-pointer ${
                      selectedEmbroidery.id === emb.id
                        ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-white'
                        : 'bg-black/40 backdrop-blur-md border-white/10 text-white/80 hover:border-white/30'
                    }`}
                  >
                    <span className="text-xs font-bold block">{emb.name}</span>
                    <span className="text-[11px] text-[#D4AF37] font-semibold">
                      {emb.priceAdd > 0 ? `+₦${emb.priceAdd.toLocaleString()}` : 'Included'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 5: Yoruba Fila Cap Matching */}
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 space-y-3 shadow-lg">
              <label className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider block flex items-center gap-1.5">
                <Crown className="w-4 h-4" />
                <span>5. Add Matching Yoruba Fila Cap</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {filas.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setSelectedFila(f)}
                    className={`p-4 rounded-xl text-left border transition-all cursor-pointer flex items-center justify-between ${
                      selectedFila.id === f.id
                        ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-white'
                        : 'bg-black/40 backdrop-blur-md border-white/10 text-white/80 hover:border-white/30'
                    }`}
                  >
                    <span className="text-xs font-medium">{f.name}</span>
                    {selectedFila.id === f.id && (
                      <Check className="w-3.5 h-3.5 text-[#D4AF37]" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Live Bespoke Summary Card */}
          <div className="lg:col-span-4 sticky top-24">
            <div className="p-6 sm:p-7 rounded-3xl bg-white/5 backdrop-blur-2xl border border-white/15 shadow-2xl space-y-6">
              <div className="border-b border-white/10 pb-4">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#D4AF37] block">
                  Bespoke Configuration Card
                </span>
                <h3 className="text-xl font-bold text-white font-serif mt-1">
                  {selectedStyle.name}
                </h3>
              </div>

              {/* Specs breakdown */}
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between text-white/80">
                  <span className="text-white/50">Base Silhouette:</span>
                  <span className="font-medium text-right">{selectedStyle.name}</span>
                </div>
                <div className="flex justify-between text-white/80">
                  <span className="text-white/50">Fabric Selected:</span>
                  <span className="font-medium text-right">{selectedFabric.name}</span>
                </div>
                <div className="flex justify-between text-white/80">
                  <span className="text-white/50">Color Scheme:</span>
                  <span className="font-medium text-right flex items-center gap-1.5 justify-end">
                    <span
                      className="w-2.5 h-2.5 rounded-full inline-block"
                      style={{ backgroundColor: selectedColor.hex }}
                    />
                    <span>{selectedColor.name}</span>
                  </span>
                </div>
                <div className="flex justify-between text-white/80">
                  <span className="text-white/50">Embroidery:</span>
                  <span className="font-medium text-right">{selectedEmbroidery.name}</span>
                </div>
                <div className="flex justify-between text-white/80">
                  <span className="text-white/50">Headwear:</span>
                  <span className="font-medium text-right">{selectedFila.name}</span>
                </div>
              </div>

              {/* Total Estimate */}
              <div className="p-4 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 space-y-1">
                <span className="text-[11px] uppercase tracking-wider text-white/50 block font-medium">Estimated Bespoke Cost</span>
                <span className="text-2xl font-extrabold text-[#D4AF37] block">
                  ₦{totalPrice.toLocaleString()}
                </span>
                <span className="text-[10px] text-[#34d399] flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>Includes tailored fitting & Abeokuta atelier craftsmanship</span>
                </span>
              </div>

              {/* Order via WhatsApp */}
              <a
                id="customizer-wa-order-btn"
                href={customWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 shadow-xl transition-all transform hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4 h-4 text-black" />
                <span>Order Custom Look via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

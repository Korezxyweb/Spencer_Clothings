import React, { useState } from 'react';
import { 
  X, 
  MessageCircle, 
  ShoppingBag, 
  Ruler, 
  Sparkles, 
  Check, 
  ShieldCheck, 
  Clock, 
  MapPin,
  Star,
  Layers,
  Scissors
} from 'lucide-react';
import { ProductItem } from '../types';
import { getProductOrderWhatsAppUrl, BRAND_CONFIG } from '../utils/whatsapp';

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onAddToCart: (product: ProductItem, size: string, color: string, notes: string) => void;
  onOpenMeasurementModal: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onOpenMeasurementModal,
}) => {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'Bespoke Custom Fit');
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]?.name || 'Default');
  const [customNotes, setCustomNotes] = useState<string>('');
  const [addedNotice, setAddedNotice] = useState(false);

  const orderWhatsAppUrl = getProductOrderWhatsAppUrl(
    product,
    selectedSize,
    selectedColor,
    customNotes
  );

  const handleAdd = () => {
    onAddToCart(product, selectedSize, selectedColor, customNotes);
    setAddedNotice(true);
    setTimeout(() => {
      setAddedNotice(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-[#0A0A0A]/90 backdrop-blur-2xl border border-white/20 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl relative my-auto max-h-[92vh] flex flex-col">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-white/10 hover:bg-[#D4AF37] text-white hover:text-black backdrop-blur-md border border-white/20 transition-all cursor-pointer shadow-lg"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Product Image */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-black/40 border border-white/15 shadow-xl">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
                {product.badge && (
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-xs font-bold text-[#D4AF37] uppercase tracking-widest">
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Atelier Note */}
              <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 text-xs text-white/70 space-y-1.5 shadow-md">
                <div className="flex items-center gap-1.5 text-[#D4AF37] font-bold uppercase tracking-wider">
                  <Scissors className="w-3.5 h-3.5" />
                  <span>Abeokuta Atelier Fitting</span>
                </div>
                <p>
                  Available for in-person fitting at our Abeokuta showroom or custom stitched to measurements sent via WhatsApp.
                </p>
              </div>
            </div>

            {/* Right: Product Details & Controls */}
            <div className="lg:col-span-7 space-y-6">
              {/* Category & Rating */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase font-bold tracking-widest text-[#D4AF37]">
                    {product.category.replace('_', ' ').toUpperCase()}
                  </span>
                  <div className="flex items-center gap-1 text-[#f59e0b] text-xs">
                    <Star className="w-4 h-4 fill-[#f59e0b]" />
                    <span className="font-bold text-white">{product.rating.toFixed(1)}</span>
                    <span className="text-white/40">({product.reviewsCount} reviews)</span>
                  </div>
                </div>

                <h2 className="text-xl sm:text-2xl font-extrabold text-white font-serif">
                  {product.title}
                </h2>

                <div className="flex items-baseline gap-3 pt-1">
                  <span className="text-2xl sm:text-3xl font-extrabold text-[#D4AF37]">
                    {product.priceFormatted}
                  </span>
                  {product.startingPriceFormatted && (
                    <span className="text-xs text-white/60">
                      ({product.startingPriceFormatted})
                    </span>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-white/80 leading-relaxed font-light">
                {product.description}
              </p>

              {/* Technical Specifications */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 text-xs">
                <div>
                  <span className="text-white/50 block">Fabric Composition</span>
                  <span className="text-white font-medium">{product.fabricDetails}</span>
                </div>
                <div>
                  <span className="text-white/50 block">Embroidery Style</span>
                  <span className="text-white font-medium">{product.embroideryType}</span>
                </div>
                <div>
                  <span className="text-white/50 block">Production Lead Time</span>
                  <span className="text-[#34d399] font-medium">{product.leadTime}</span>
                </div>
                <div>
                  <span className="text-white/50 block">Best For Occasions</span>
                  <span className="text-white font-medium">{product.occasions.join(', ')}</span>
                </div>
              </div>

              {/* Color Selection */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-white/80 uppercase tracking-wider block">
                  Select Color Tone: <span className="text-[#D4AF37]">{selectedColor}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((col, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedColor(col.name)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-medium flex items-center gap-2 border transition-all cursor-pointer ${
                        selectedColor === col.name
                          ? 'border-[#D4AF37] bg-[#D4AF37]/20 text-white'
                          : 'border-white/10 bg-black/40 backdrop-blur-md text-white/80 hover:border-white/30'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/20"
                        style={{ backgroundColor: col.hex }}
                      />
                      <span>{col.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-white/80 uppercase tracking-wider block">
                    Choose Size / Fit:
                  </label>
                  <button
                    onClick={() => {
                      onClose();
                      onOpenMeasurementModal();
                    }}
                    className="text-xs text-[#D4AF37] hover:underline flex items-center gap-1 cursor-pointer font-bold uppercase tracking-wider"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    <span>Open Bespoke Measurement Studio</span>
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                        selectedSize === size
                          ? 'bg-[#D4AF37] text-black shadow-lg'
                          : 'bg-black/40 backdrop-blur-md text-white/80 border border-white/10 hover:border-[#D4AF37]/40'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Request / Note */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-white/80 block">
                  Custom Sizing / Fitting Notes (Optional):
                </label>
                <input
                  type="text"
                  placeholder="e.g., Chest: 42in, Agbada length 58in, Needed for wedding next Saturday"
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              {/* Main Actions */}
              <div className="space-y-3 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* WhatsApp Order Button */}
                  <a
                    id="modal-order-wa-btn"
                    href={orderWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 shadow-lg transition-all"
                  >
                    <MessageCircle className="w-4 h-4 text-black" />
                    <span>Order via WhatsApp</span>
                  </a>

                  {/* Add to Shopping Bag */}
                  <button
                    id="modal-add-to-bag-btn"
                    onClick={handleAdd}
                    className="w-full py-3.5 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#b8852c] text-black font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
                  >
                    {addedNotice ? (
                      <>
                        <Check className="w-4 h-4 text-black" />
                        <span>Added to Order Bag!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4 text-black" />
                        <span>Add to Order Bag</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Direct Telephone Call Button */}
                <div className="flex items-center justify-between text-xs text-white/60 pt-2 border-t border-white/10">
                  <span>Questions about fabric or sizing?</span>
                  <a
                    id="modal-call-direct"
                    href={BRAND_CONFIG.phoneCall}
                    className="text-[#D4AF37] hover:underline font-bold uppercase tracking-wider flex items-center gap-1"
                  >
                    <span>Call Showroom: {BRAND_CONFIG.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

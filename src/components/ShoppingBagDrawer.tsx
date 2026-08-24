import React, { useState } from 'react';
import { 
  X, 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  MessageCircle, 
  ShieldCheck, 
  MapPin, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { CartItem } from '../types';
import { getCartCheckoutWhatsAppUrl, BRAND_CONFIG } from '../utils/whatsapp';

interface ShoppingBagDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
  onOpenMeasurementModal: () => void;
}

export const ShoppingBagDrawer: React.FC<ShoppingBagDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOpenMeasurementModal,
}) => {
  const [deliveryLocation, setDeliveryLocation] = useState('Abeokuta Showroom Pickup / Delivery');

  if (!isOpen) return null;

  const totalAmount = items.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const checkoutWhatsAppUrl = getCartCheckoutWhatsAppUrl(
    items,
    totalAmount,
    deliveryLocation
  );

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-md flex justify-end animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-[#0A0A0A]/95 backdrop-blur-2xl border-l border-white/20 h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="p-5 bg-white/5 backdrop-blur-md border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
            <h2 className="text-base font-bold text-white font-serif">
              Bespoke Order Bag
            </h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30 font-bold">
              {items.length} {items.length === 1 ? 'item' : 'items'}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-[#D4AF37] text-white hover:text-black border border-white/15 transition-all cursor-pointer shadow-md"
            aria-label="Close bag"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 shadow-inner">
              <ShoppingBag className="w-8 h-8 opacity-40" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-white font-serif">Your Order Bag is Empty</h3>
              <p className="text-xs text-white/70 max-w-xs leading-relaxed">
                Explore our Royal Agbada, Senator wear, and Yoruba Fila caps to start building your bespoke look.
              </p>
            </div>
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-[#D4AF37] text-black text-xs font-bold uppercase tracking-wider hover:bg-[#b8852c] transition-all cursor-pointer shadow-lg"
            >
              Explore Collections
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {items.map((item, idx) => (
              <div
                key={`${item.product.id}-${idx}`}
                className="p-3.5 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 flex gap-3 relative group shadow-sm"
              >
                {/* Thumb */}
                <div className="w-16 h-20 rounded-xl overflow-hidden bg-black/40 shrink-0 border border-white/10">
                  <img
                    src={item.product.image}
                    alt={item.product.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-white truncate font-serif">
                      {item.product.title}
                    </h4>
                    <span className="text-[11px] text-[#D4AF37] font-bold block">
                      ₦{(item.product.price * item.quantity).toLocaleString()}
                    </span>
                    <div className="flex items-center gap-2 text-[10px] text-white/60 mt-0.5">
                      <span>Size: {item.selectedSize}</span>
                      {item.selectedColor && (
                        <span>• {item.selectedColor}</span>
                      )}
                    </div>
                  </div>

                  {/* Quantity Controls & Remove */}
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-1.5 bg-black/40 px-2 py-0.5 rounded-lg border border-white/10">
                      <button
                        onClick={() => onUpdateQuantity(idx, item.quantity - 1)}
                        className="text-white/70 hover:text-white cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold text-white px-1">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(idx, item.quantity + 1)}
                        className="text-white/70 hover:text-white cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(idx)}
                      className="p-1 text-white/50 hover:text-red-400 transition-colors cursor-pointer"
                      title="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Quick Measurement Reminder */}
            <button
              onClick={() => {
                onClose();
                onOpenMeasurementModal();
              }}
              className="w-full p-3.5 rounded-2xl bg-[#D4AF37]/10 backdrop-blur-md border border-[#D4AF37]/30 hover:border-[#D4AF37] text-xs text-left flex items-center justify-between text-white/90 hover:text-[#D4AF37] transition-all cursor-pointer shadow-sm"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span className="font-medium">Add Custom Body Measurements to this order?</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
            </button>
          </div>
        )}

        {/* Footer with Checkout */}
        {items.length > 0 && (
          <div className="p-5 bg-white/5 backdrop-blur-md border-t border-white/10 space-y-4">
            {/* Delivery Location Selector */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold uppercase tracking-wider text-white/80 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#D4AF37]" />
                <span>Delivery / Fitting Location:</span>
              </label>
              <select
                value={deliveryLocation}
                onChange={(e) => setDeliveryLocation(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="Abeokuta Showroom Pickup (Camp)">Abeokuta Showroom Pickup (Camp)</option>
                <option value="Abeokuta City Doorstep Delivery">Abeokuta City Doorstep Delivery</option>
                <option value="Lagos Express Dispatch">Lagos Express Dispatch (1-2 Days)</option>
                <option value="Ibadan / Ogun / Oyo Dispatch">Ibadan / Ogun / Oyo State Dispatch</option>
                <option value="Nationwide Nigeria Delivery (Abuja/PH/East)">Nationwide Nigeria Delivery</option>
                <option value="International Express Shipping (DHL/FedEx)">International Express Shipping</option>
              </select>
            </div>

            {/* Total */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-white/60">
                <span>Estimated Subtotal</span>
                <span className="text-white font-semibold">₦{totalAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-baseline pt-1 border-t border-white/10">
                <span className="text-sm font-bold text-white">Total (NGN):</span>
                <span className="text-xl font-extrabold text-[#D4AF37]">
                  ₦{totalAmount.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Checkout via WhatsApp Button */}
            <a
              id="cart-checkout-wa-btn"
              href={checkoutWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 shadow-xl transition-all"
            >
              <MessageCircle className="w-4 h-4 text-black" />
              <span>Checkout Order via WhatsApp</span>
            </a>

            <p className="text-[10px] text-center text-white/50">
              Direct conversation with our Abeokuta tailor to finalize fabric, measurements & deposit.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

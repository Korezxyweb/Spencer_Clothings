import React, { useState, useEffect } from 'react';
import { 
  X, 
  Ruler, 
  MessageCircle, 
  Sparkles, 
  Info, 
  Check, 
  HelpCircle, 
  Crown,
  Save,
  RotateCcw
} from 'lucide-react';
import { MeasurementProfile, ProductCategory } from '../types';
import { getMeasurementBookingWhatsAppUrl } from '../utils/whatsapp';

interface MeasurementBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCategory?: ProductCategory;
}

const STORAGE_KEY = 'spencer_bespoke_measurements_v1';

const defaultProfile: MeasurementProfile = {
  fullName: '',
  phoneNumber: '',
  whatsappNumber: '',
  email: '',
  occasionDate: '',
  preferredGarment: 'royal_agbada',
  unit: 'inches',
  chest: '',
  shoulder: '',
  sleeveLength: '',
  shirtLength: '',
  neck: '',
  bicep: '',
  agbadaLength: '',
  agbadaSpan: '',
  waist: '',
  hip: '',
  thigh: '',
  trouserLength: '',
  inseam: '',
  ankle: '',
  filaCapCircumference: '',
  fabricPreference: 'Spencer Luxury Selection',
  customNotes: '',
};

export const MeasurementBookingModal: React.FC<MeasurementBookingModalProps> = ({
  isOpen,
  onClose,
  initialCategory,
}) => {
  const [profile, setProfile] = useState<MeasurementProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return defaultProfile;
  });

  const [activeTab, setActiveTab] = useState<'upper' | 'lower' | 'headwear' | 'client'>('client');
  const [saveNotice, setSaveNotice] = useState(false);

  useEffect(() => {
    if (initialCategory && initialCategory !== 'all') {
      setProfile((prev) => ({ ...prev, preferredGarment: initialCategory }));
    }
  }, [initialCategory]);

  if (!isOpen) return null;

  const handleChange = (field: keyof MeasurementProfile, value: string) => {
    setProfile((prev) => {
      const updated = { ...prev, [field]: value };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
  };

  const handleSaveToDevice = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
      setSaveNotice(true);
      setTimeout(() => setSaveNotice(false), 2000);
    } catch (e) {}
  };

  const handleReset = () => {
    if (window.confirm('Reset all measurement inputs?')) {
      setProfile(defaultProfile);
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const whatsappUrl = getMeasurementBookingWhatsAppUrl(profile);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-[#0A0A0A]/90 backdrop-blur-2xl border border-white/20 rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl relative my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-white/5 backdrop-blur-md border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center text-[#D4AF37] shadow-inner">
              <Ruler className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-white font-serif flex items-center gap-2">
                <span>Bespoke Measurement Studio</span>
                <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30 font-sans font-bold uppercase tracking-wider">
                  Abeokuta Atelier
                </span>
              </h2>
              <p className="text-xs text-white/70">
                Submit your body measurements directly to our Master Tailor for precision cutting.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-white/10 hover:bg-[#D4AF37] text-white hover:text-black border border-white/20 transition-all cursor-pointer shadow-lg"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1.5 bg-black/40 p-2.5 border-b border-white/10 overflow-x-auto text-xs font-semibold">
          <button
            onClick={() => setActiveTab('client')}
            className={`px-4 py-2 rounded-xl transition-all whitespace-nowrap cursor-pointer uppercase tracking-wider text-[11px] font-bold ${
              activeTab === 'client'
                ? 'bg-[#D4AF37] text-black shadow-md'
                : 'text-white/70 hover:bg-white/10'
            }`}
          >
            1. Client & Occasion
          </button>
          <button
            onClick={() => setActiveTab('upper')}
            className={`px-4 py-2 rounded-xl transition-all whitespace-nowrap cursor-pointer uppercase tracking-wider text-[11px] font-bold ${
              activeTab === 'upper'
                ? 'bg-[#D4AF37] text-black shadow-md'
                : 'text-white/70 hover:bg-white/10'
            }`}
          >
            2. Top & Agbada Sizing
          </button>
          <button
            onClick={() => setActiveTab('lower')}
            className={`px-4 py-2 rounded-xl transition-all whitespace-nowrap cursor-pointer uppercase tracking-wider text-[11px] font-bold ${
              activeTab === 'lower'
                ? 'bg-[#D4AF37] text-black shadow-md'
                : 'text-white/70 hover:bg-white/10'
            }`}
          >
            3. Trouser / Sokoto
          </button>
          <button
            onClick={() => setActiveTab('headwear')}
            className={`px-4 py-2 rounded-xl transition-all whitespace-nowrap cursor-pointer uppercase tracking-wider text-[11px] font-bold ${
              activeTab === 'headwear'
                ? 'bg-[#D4AF37] text-black shadow-md'
                : 'text-white/70 hover:bg-white/10'
            }`}
          >
            4. Yoruba Fila Cap
          </button>

          {/* Unit Switcher */}
          <div className="ml-auto flex items-center gap-1 bg-white/5 backdrop-blur-md p-1 rounded-xl border border-white/10 text-[11px] shrink-0">
            <button
              onClick={() => handleChange('unit', 'inches')}
              className={`px-2.5 py-1 rounded-lg cursor-pointer transition-all ${
                profile.unit === 'inches' ? 'bg-[#D4AF37] text-black font-bold' : 'text-white/60'
              }`}
            >
              Inches (in)
            </button>
            <button
              onClick={() => handleChange('unit', 'cm')}
              className={`px-2.5 py-1 rounded-lg cursor-pointer transition-all ${
                profile.unit === 'cm' ? 'bg-[#D4AF37] text-black font-bold' : 'text-white/60'
              }`}
            >
              Centimeters (cm)
            </button>
          </div>
        </div>

        {/* Modal Form Content */}
        <div className="overflow-y-auto p-6 space-y-6 flex-1">
          {/* TAB 1: CLIENT DETAILS & OCCASION */}
          {activeTab === 'client' && (
            <div className="space-y-4 animate-in fade-in">
              <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 flex items-start gap-3 text-xs text-white/80">
                <Info className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <p>
                  Fill in your details below. If you don't know your exact measurements right now, fill what you know and our master tailor will guide you during your WhatsApp fitting consultation!
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-white/80 block mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Chief Adeleke Johnson"
                    value={profile.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-white/80 block mb-1">
                    Phone / Call Line *
                  </label>
                  <input
                    type="tel"
                    placeholder="e.g. 0812 345 6789"
                    value={profile.phoneNumber}
                    onChange={(e) => handleChange('phoneNumber', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-white/80 block mb-1">
                    Garment of Choice
                  </label>
                  <select
                    value={profile.preferredGarment}
                    onChange={(e) => handleChange('preferredGarment', e.target.value as ProductCategory)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  >
                    <option value="royal_agbada">Royal Agbada (Starting ₦100,000)</option>
                    <option value="senator_wear">Senator Wear (Starting ₦50,000)</option>
                    <option value="ankara_designs">Ankara Designs (Starting ₦25,000)</option>
                    <option value="dansiki">Dansiki Tunics (Starting ₦35,000)</option>
                    <option value="twopiece_sets">Two-Piece Sets (Starting ₦40,000)</option>
                    <option value="vintage_tops">Vintage Tops (Starting ₦15,000)</option>
                    <option value="yoruba_fila">Yoruba Fila Caps (Starting ₦5,000)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-white/80 block mb-1">
                    Event / Owambe Date (or Deadline)
                  </label>
                  <input
                    type="date"
                    value={profile.occasionDate}
                    onChange={(e) => handleChange('occasionDate', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-white/80 block mb-1">
                  Fabric & Color Preference
                </label>
                <input
                  type="text"
                  placeholder="e.g. Emerald Green Silk Brocade, Midnight Navy Cashmere Wool, Golden Aso-Oke..."
                  value={profile.fabricPreference}
                  onChange={(e) => handleChange('fabricPreference', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-white/80 block mb-1">
                  Specific Requests or Notes
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Need high collar on Senator suit, extra sleeve length, or embroidery pattern preference"
                  value={profile.customNotes}
                  onChange={(e) => handleChange('customNotes', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('upper')}
                  className="px-6 py-2.5 rounded-xl bg-[#D4AF37] text-black text-xs font-bold uppercase tracking-wider hover:bg-[#b8852c] transition-all cursor-pointer shadow-md"
                >
                  Continue to Top Measurements →
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: UPPER BODY & AGBADA */}
          {activeTab === 'upper' && (
            <div className="space-y-4 animate-in fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold text-white/80 block mb-1">
                    Chest Circumference ({profile.unit})
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    placeholder="e.g. 42"
                    value={profile.chest}
                    onChange={(e) => handleChange('chest', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                  <span className="text-[10px] text-white/50 mt-0.5 block">Measure fullest part of chest</span>
                </div>

                <div>
                  <label className="text-xs font-bold text-white/80 block mb-1">
                    Shoulder Width ({profile.unit})
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    placeholder="e.g. 18.5"
                    value={profile.shoulder}
                    onChange={(e) => handleChange('shoulder', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                  <span className="text-[10px] text-white/50 mt-0.5 block">From shoulder bone to shoulder bone</span>
                </div>

                <div>
                  <label className="text-xs font-bold text-white/80 block mb-1">
                    Sleeve Length ({profile.unit})
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    placeholder="e.g. 25"
                    value={profile.sleeveLength}
                    onChange={(e) => handleChange('sleeveLength', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                  <span className="text-[10px] text-white/50 mt-0.5 block">Shoulder point to wrist bone</span>
                </div>

                <div>
                  <label className="text-xs font-bold text-white/80 block mb-1">
                    Top / Shirt Length ({profile.unit})
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    placeholder="e.g. 34"
                    value={profile.shirtLength}
                    onChange={(e) => handleChange('shirtLength', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                  <span className="text-[10px] text-white/50 mt-0.5 block">Shoulder to desired hem length</span>
                </div>

                <div>
                  <label className="text-xs font-bold text-white/80 block mb-1">
                    Neck Collar ({profile.unit})
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    placeholder="e.g. 16.5"
                    value={profile.neck}
                    onChange={(e) => handleChange('neck', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                  <span className="text-[10px] text-white/50 mt-0.5 block">Base of neck + 1 finger comfort</span>
                </div>

                <div>
                  <label className="text-xs font-bold text-white/80 block mb-1">
                    Agbada Robe Length ({profile.unit})
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    placeholder="e.g. 56"
                    value={profile.agbadaLength}
                    onChange={(e) => handleChange('agbadaLength', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                  <span className="text-[10px] text-white/50 mt-0.5 block">Shoulder to mid-shin/ankle for Agbada</span>
                </div>
              </div>

              <div className="flex justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('client')}
                  className="px-5 py-2.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/20"
                >
                  ← Back
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('lower')}
                  className="px-6 py-2.5 rounded-xl bg-[#D4AF37] text-black text-xs font-bold uppercase tracking-wider hover:bg-[#b8852c] shadow-md"
                >
                  Next: Trouser Sizing →
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: LOWER BODY / SOKOTO */}
          {activeTab === 'lower' && (
            <div className="space-y-4 animate-in fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold text-white/80 block mb-1">
                    Trouser Waist ({profile.unit})
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    placeholder="e.g. 34"
                    value={profile.waist}
                    onChange={(e) => handleChange('waist', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                  <span className="text-[10px] text-white/50 mt-0.5 block">Where you wear your trousers</span>
                </div>

                <div>
                  <label className="text-xs font-bold text-white/80 block mb-1">
                    Trouser Full Length ({profile.unit})
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    placeholder="e.g. 41"
                    value={profile.trouserLength}
                    onChange={(e) => handleChange('trouserLength', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                  <span className="text-[10px] text-white/50 mt-0.5 block">Waistline down to shoe level</span>
                </div>

                <div>
                  <label className="text-xs font-bold text-white/80 block mb-1">
                    Thigh Circumference ({profile.unit})
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    placeholder="e.g. 24"
                    value={profile.thigh}
                    onChange={(e) => handleChange('thigh', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                  <span className="text-[10px] text-white/50 mt-0.5 block">Widest part of upper thigh</span>
                </div>

                <div>
                  <label className="text-xs font-bold text-white/80 block mb-1">
                    Hip Circumference ({profile.unit})
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    placeholder="e.g. 42"
                    value={profile.hip}
                    onChange={(e) => handleChange('hip', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                  <span className="text-[10px] text-white/50 mt-0.5 block">Widest part of hips/glutes</span>
                </div>

                <div>
                  <label className="text-xs font-bold text-white/80 block mb-1">
                    Ankle / Bottom Width ({profile.unit})
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    placeholder="e.g. 14"
                    value={profile.ankle}
                    onChange={(e) => handleChange('ankle', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                  <span className="text-[10px] text-white/50 mt-0.5 block">Slim vs traditional flare width</span>
                </div>
              </div>

              <div className="flex justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('upper')}
                  className="px-5 py-2.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/20"
                >
                  ← Back
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('headwear')}
                  className="px-6 py-2.5 rounded-xl bg-[#D4AF37] text-black text-xs font-bold uppercase tracking-wider hover:bg-[#b8852c] shadow-md"
                >
                  Next: Yoruba Fila Cap →
                </button>
              </div>
            </div>
          )}

          {/* TAB 4: HEADWEAR / YORUBA FILA */}
          {activeTab === 'headwear' && (
            <div className="space-y-4 animate-in fade-in">
              <div className="p-5 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 space-y-2">
                <h4 className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider flex items-center gap-1.5">
                  <Crown className="w-3.5 h-3.5" />
                  <span>How to measure for your Yoruba Fila Cap</span>
                </h4>
                <p className="text-xs text-white/70 leading-relaxed">
                  Wrap a flexible tape measure around your head, just above your ears and across the middle of your forehead (roughly 1 inch above your eyebrows). Standard adult Nigerian men sizes are <strong>22, 22.5, 23, and 23.5 inches</strong>.
                </p>
              </div>

              <div>
                <label className="text-xs font-bold text-white/80 block mb-2">
                  Select or Enter Fila Cap Size ({profile.unit}):
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {['21.5', '22.0', '22.5', '23.0', '23.5', '24.0'].map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => handleChange('filaCapCircumference', sz)}
                      className={`p-3 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                        profile.filaCapCircumference === sz
                          ? 'bg-[#D4AF37] text-black border-[#D4AF37] shadow-md'
                          : 'bg-black/40 backdrop-blur-md text-white/80 border-white/10 hover:border-[#D4AF37]/50'
                      }`}
                    >
                      Size {sz} {profile.unit}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-white/80 block mb-1">
                  Or Type Custom Head Circumference:
                </label>
                <input
                  type="text"
                  placeholder="e.g. 22.75 inches"
                  value={profile.filaCapCircumference}
                  onChange={(e) => handleChange('filaCapCircumference', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="flex justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('lower')}
                  className="px-5 py-2.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/20"
                >
                  ← Back
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 bg-white/5 backdrop-blur-md border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handleSaveToDevice}
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {saveNotice ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#34d399]" />
                  <span className="text-[#34d399]">Saved to Device!</span>
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Save Draft</span>
                </>
              )}
            </button>

            <button
              onClick={handleReset}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs text-white/70 hover:text-white transition-colors cursor-pointer"
              title="Clear all fields"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Direct WhatsApp Submission */}
          <a
            id="submit-measurements-wa-btn"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 shadow-xl transition-all transform hover:-translate-y-0.5"
          >
            <MessageCircle className="w-4 h-4 text-black" />
            <span>Send Measurements to WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};

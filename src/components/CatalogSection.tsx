import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Sparkles, 
  MessageCircle, 
  Eye, 
  ShoppingBag, 
  Crown, 
  Filter, 
  Check,
  Star,
  SlidersHorizontal,
  X
} from 'lucide-react';
import { ProductCategory, ProductItem } from '../types';
import { CATEGORIES_DATA, PRODUCTS_DATA } from '../data/products';
import { getProductOrderWhatsAppUrl } from '../utils/whatsapp';

interface CatalogSectionProps {
  selectedCategory: ProductCategory;
  onSelectCategory: (category: ProductCategory) => void;
  onViewDetails: (product: ProductItem) => void;
  onAddToCart: (product: ProductItem, size?: string) => void;
  onOpenMeasurementModal: () => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  selectedCategory,
  onSelectCategory,
  onViewDetails,
  onAddToCart,
  onOpenMeasurementModal,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOccasion, setSelectedOccasion] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [addedItemNotice, setAddedItemNotice] = useState<string | null>(null);

  // Extract all unique occasions across products
  const allOccasions = useMemo(() => {
    const set = new Set<string>();
    PRODUCTS_DATA.forEach((p) => p.occasions.forEach((occ) => set.add(occ)));
    return ['all', ...Array.from(set)];
  }, []);

  // Filter & Sort products
  const filteredProducts = useMemo(() => {
    return PRODUCTS_DATA.filter((product) => {
      // Category filter
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }
      // Search filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchTitle = product.title.toLowerCase().includes(query);
        const matchDesc = product.description.toLowerCase().includes(query);
        const matchFabric = product.fabricDetails.toLowerCase().includes(query);
        if (!matchTitle && !matchDesc && !matchFabric) return false;
      }
      // Occasion filter
      if (selectedOccasion !== 'all') {
        if (!product.occasions.includes(selectedOccasion)) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (a.isFeatured && !b.isFeatured) return -1;
      if (!a.isFeatured && b.isFeatured) return 1;
      return 0;
    });
  }, [selectedCategory, searchQuery, selectedOccasion, sortBy]);

  const handleQuickAdd = (product: ProductItem) => {
    const defaultSize = product.sizes[0] || 'Bespoke Fit';
    onAddToCart(product, defaultSize);
    setAddedItemNotice(product.title);
    setTimeout(() => setAddedItemNotice(null), 3000);
  };

  const activeCategoryInfo = CATEGORIES_DATA.find((c) => c.id === selectedCategory);

  return (
    <section id="catalog" className="py-20 px-4 sm:px-6 lg:px-8 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Catalog Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/15 text-xs text-[#D4AF37] uppercase font-bold tracking-widest shadow-md">
            <Crown className="w-3.5 h-3.5" />
            <span>Spencer Bespoke Catalog</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-serif">
            Curated African Menswear Collections
          </h2>

          <p className="text-sm sm:text-base text-white/70">
            Explore our ready-to-order collections and bespoke commissions. Every garment is crafted with authentic heritage techniques and tailored to perfection in Abeokuta.
          </p>
        </div>

        {/* Temporary Added to Bag Banner Notification */}
        {addedItemNotice && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#065F46]/90 backdrop-blur-xl text-white px-6 py-3 rounded-2xl border border-[#34d399]/40 shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5">
            <Check className="w-5 h-5 text-[#34d399]" />
            <span className="text-xs sm:text-sm font-medium">
              Added <strong>"{addedItemNotice}"</strong> to your order bag!
            </span>
          </div>
        )}

        {/* Category Navigation Pills with Starting Prices */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-thin">
          <button
            id="cat-tab-all"
            onClick={() => onSelectCategory('all')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
              selectedCategory === 'all'
                ? 'bg-[#D4AF37] text-black shadow-lg'
                : 'bg-white/5 backdrop-blur-md text-white/80 hover:bg-white/15 border border-white/10'
            }`}
          >
            <span>All Collections</span>
            <span
              className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                selectedCategory === 'all'
                  ? 'bg-black/20 text-black font-bold'
                  : 'bg-white/10 text-white/60'
              }`}
            >
              {PRODUCTS_DATA.length}
            </span>
          </button>

          {CATEGORIES_DATA.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`cat-tab-${cat.id}`}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
                  isSelected
                    ? 'bg-[#D4AF37] text-black shadow-lg'
                    : 'bg-white/5 backdrop-blur-md text-white/80 hover:bg-white/15 border border-white/10 hover:border-[#D4AF37]/40'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded font-mono font-medium ${
                    isSelected
                      ? 'bg-black/20 text-black font-bold'
                      : 'bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30'
                  }`}
                >
                  From {cat.startingPriceFormatted}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Category Description Banner (if single category selected) */}
        {activeCategoryInfo && selectedCategory !== 'all' && (
          <div className="p-5 sm:p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-white font-serif">
                  {activeCategoryInfo.label}
                </h3>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30 font-bold uppercase tracking-wider">
                  Starting from {activeCategoryInfo.startingPriceFormatted}
                </span>
              </div>
              <p className="text-xs text-white/70 mt-1 max-w-2xl">
                {activeCategoryInfo.description}
              </p>
            </div>
            <button
              onClick={onOpenMeasurementModal}
              className="px-5 py-2.5 rounded-xl bg-white/10 backdrop-blur-md hover:bg-white/20 border border-white/20 text-xs font-bold uppercase tracking-wider text-white hover:text-[#D4AF37] shrink-0 transition-all cursor-pointer"
            >
              Book Custom {activeCategoryInfo.label} Fit
            </button>
          </div>
        )}

        {/* Filter Controls: Search & Occasion & Sort */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-lg">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-white/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="catalog-search-input"
              type="text"
              placeholder="Search by attire title, fabric, silk, brocade, cashmere..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Occasion / Sort Controls */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Occasion Filter */}
            <div className="flex items-center gap-1.5 text-xs text-white/80">
              <Filter className="w-3.5 h-3.5 text-[#D4AF37]" />
              <select
                id="catalog-occasion-select"
                value={selectedOccasion}
                onChange={(e) => setSelectedOccasion(e.target.value)}
                className="bg-black/40 backdrop-blur-md border border-white/10 text-white rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="all">All Occasions</option>
                {allOccasions
                  .filter((o) => o !== 'all')
                  .map((occ) => (
                    <option key={occ} value={occ}>
                      {occ}
                    </option>
                  ))}
              </select>
            </div>

            {/* Sort Filter */}
            <div className="flex items-center gap-1.5 text-xs text-white/80">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#D4AF37]" />
              <select
                id="catalog-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-black/40 backdrop-blur-md border border-white/10 text-white rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="featured">Featured First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 space-y-4">
            <p className="text-base text-white/70">No garments found matching your filters.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedOccasion('all');
                onSelectCategory('all');
              }}
              className="px-5 py-2.5 rounded-xl bg-[#D4AF37] text-black text-xs font-bold uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const orderWhatsAppUrl = getProductOrderWhatsAppUrl(product);

              return (
                <div
                  key={product.id}
                  id={`product-card-${product.id}`}
                  className="bg-white/5 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-300 flex flex-col group hover:-translate-y-1 shadow-xl relative"
                >
                  {/* Product Image Container */}
                  <div className="relative aspect-[3/4] bg-black/40 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />

                    {/* Badge */}
                    {product.badge && (
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">
                        {product.badge}
                      </span>
                    )}

                    {/* Quick View Details Icon Button */}
                    <button
                      onClick={() => onViewDetails(product)}
                      className="absolute top-3 right-3 p-2.5 rounded-full bg-black/60 hover:bg-[#D4AF37] text-white hover:text-black backdrop-blur-md border border-white/20 transition-colors shadow-lg cursor-pointer"
                      title="View Details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    {/* Category Overlay Tag */}
                    <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between pointer-events-none">
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-black/70 text-white/80 backdrop-blur-md border border-white/10 font-bold uppercase tracking-wider">
                        {product.category.replace('_', ' ').toUpperCase()}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#065F46]/80 text-[#34d399] backdrop-blur-md border border-[#34d399]/30 font-medium">
                        {product.leadTime}
                      </span>
                    </div>
                  </div>

                  {/* Product Card Details */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-1 text-[11px] text-white/60">
                        <div className="flex items-center gap-1 text-[#f59e0b]">
                          <Star className="w-3.5 h-3.5 fill-[#f59e0b]" />
                          <span className="font-semibold text-white">{product.rating.toFixed(1)}</span>
                          <span className="text-white/40">({product.reviewsCount})</span>
                        </div>
                        {product.startingPriceFormatted && (
                          <span className="text-[10px] text-[#D4AF37] font-semibold">
                            {product.startingPriceFormatted}
                          </span>
                        )}
                      </div>

                      <h3
                        onClick={() => onViewDetails(product)}
                        className="text-sm sm:text-base font-bold text-white group-hover:text-[#D4AF37] transition-colors line-clamp-1 font-serif cursor-pointer"
                        title={product.title}
                      >
                        {product.title}
                      </h3>

                      <p className="text-xs text-white/70 line-clamp-2 leading-relaxed font-light">
                        {product.description}
                      </p>

                      {/* Fabric tag preview */}
                      <div className="pt-1">
                        <span className="text-[10px] text-white/80 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 inline-block truncate max-w-full">
                          🧵 {product.fabricDetails}
                        </span>
                      </div>
                    </div>

                    {/* Price & Action Buttons */}
                    <div className="pt-3 border-t border-white/10 space-y-3">
                      <div className="flex items-baseline justify-between">
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-white/50 block font-medium">Price (NGN)</span>
                          <span className="text-base sm:text-lg font-extrabold text-[#D4AF37]">
                            {product.priceFormatted}
                          </span>
                        </div>

                        {/* Color swatches preview */}
                        <div className="flex items-center gap-1">
                          {product.colors.slice(0, 3).map((col, idx) => (
                            <span
                              key={idx}
                              className="w-3 h-3 rounded-full border border-white/20 shadow-sm"
                              style={{ backgroundColor: col.hex }}
                              title={col.name}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Dual Action Buttons */}
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        {/* Order on WhatsApp */}
                        <a
                          id={`order-wa-${product.id}`}
                          href={orderWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-2.5 px-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-black text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-md text-center"
                          title={`Order ${product.title} via WhatsApp`}
                        >
                          <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">WhatsApp</span>
                        </a>

                        {/* View Details / Add to Bag */}
                        <button
                          id={`view-detail-${product.id}`}
                          onClick={() => onViewDetails(product)}
                          className="py-2.5 px-2 rounded-xl bg-white/10 backdrop-blur-md hover:bg-white/20 text-white hover:text-[#D4AF37] border border-white/20 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer text-center"
                        >
                          <Eye className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">Details</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

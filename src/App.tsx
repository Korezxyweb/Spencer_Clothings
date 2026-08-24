import React, { useState, useEffect } from 'react';
import { ProductCategory, ProductItem, CartItem } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { CatalogSection } from './components/CatalogSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { MeasurementBookingModal } from './components/MeasurementBookingModal';
import { BespokeCustomizer } from './components/BespokeCustomizer';
import { ShoppingBagDrawer } from './components/ShoppingBagDrawer';
import { ShowroomSection } from './components/ShowroomSection';
import { Footer } from './components/Footer';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';

const CART_STORAGE_KEY = 'spencer_clothings_cart_v1';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMeasurementModalOpen, setIsMeasurementModalOpen] = useState(false);
  const [activeProductDetail, setActiveProductDetail] = useState<ProductItem | null>(null);

  // Cart State with Local Storage Persistence
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch (e) {
      console.error(e);
    }
  }, [cartItems]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddToCart = (
    product: ProductItem,
    size: string = 'Bespoke Custom Fit',
    color?: string,
    notes?: string
  ) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === size &&
          item.selectedColor === color
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += 1;
        return updated;
      }

      return [
        ...prev,
        {
          product,
          quantity: 1,
          selectedSize: size,
          selectedColor: color || product.colors[0]?.name,
          customNotes: notes,
        },
      ];
    });
  };

  const handleUpdateQuantity = (index: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveFromCart(index);
      return;
    }
    setCartItems((prev) => {
      const updated = [...prev];
      updated[index].quantity = newQty;
      return updated;
    });
  };

  const handleRemoveFromCart = (index: number) => {
    setCartItems((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen frosted-glass-bg text-[#f4ede4] flex flex-col selection:bg-[#D4AF37] selection:text-[#0A0A0A] relative overflow-x-hidden">
      {/* Ambient background glow orbs */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-[#065F46]/30 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="fixed bottom-0 left-0 w-[500px] h-[500px] bg-[#1E1B4B]/40 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[160px] pointer-events-none -z-10" />

      {/* Navigation Header */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenMeasurementModal={() => setIsMeasurementModalOpen(true)}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          scrollToSection('catalog');
        }}
        onScrollToSection={scrollToSection}
      />

      {/* Main Application Sections */}
      <main className="flex-grow">
        {/* 1. Cinematic Hero Section */}
        <Hero
          onOpenMeasurementModal={() => setIsMeasurementModalOpen(true)}
          onExploreCatalog={() => scrollToSection('catalog')}
        />

        {/* 2. Craftsmanship & Heritage Section */}
        <CraftsmanshipSection />

        {/* 3. Interactive Garment Catalog Section */}
        <CatalogSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onViewDetails={(product) => setActiveProductDetail(product)}
          onAddToCart={(product, size) => handleAddToCart(product, size)}
          onOpenMeasurementModal={() => setIsMeasurementModalOpen(true)}
        />

        {/* 4. Virtual Bespoke Tailoring Customizer Studio */}
        <BespokeCustomizer />

        {/* 5. Physical Showroom & Contact Section (Abeokuta, Camp) */}
        <ShowroomSection />
      </main>

      {/* Footer Section with Addresses & Social Links */}
      <Footer
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          scrollToSection('catalog');
        }}
        onScrollToSection={scrollToSection}
        onOpenMeasurementModal={() => setIsMeasurementModalOpen(true)}
      />

      {/* Modals & Drawers */}
      <ProductDetailModal
        product={activeProductDetail}
        onClose={() => setActiveProductDetail(null)}
        onAddToCart={(product, size, color, notes) =>
          handleAddToCart(product, size, color, notes)
        }
        onOpenMeasurementModal={() => setIsMeasurementModalOpen(true)}
      />

      <MeasurementBookingModal
        isOpen={isMeasurementModalOpen}
        onClose={() => setIsMeasurementModalOpen(false)}
        initialCategory={selectedCategory !== 'all' ? selectedCategory : undefined}
      />

      <ShoppingBagDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onOpenMeasurementModal={() => {
          setIsCartOpen(false);
          setIsMeasurementModalOpen(true);
        }}
      />

      {/* Sticky Floating WhatsApp & Phone Call Action Widget */}
      <WhatsAppFloatingButton />
    </div>
  );
}

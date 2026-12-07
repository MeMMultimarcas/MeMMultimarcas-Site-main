import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CollectionSection } from './components/CollectionSection';
import { AboutSection } from './components/AboutSection';
import { FaqSection } from './components/FaqSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ScrollSideRail } from './components/ScrollSideRail';
import type { ProductItem } from './data/storeData';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-[#F6F6F4] text-[#111113]">
      <Navbar />

      <main className="flex-1 w-full min-w-0">
        <HeroSection />
        <CollectionSection onSelectProduct={setSelectedProduct} />
        <AboutSection />
        <FaqSection />
        <LocationSection />
      </main>

      <Footer />
      <ScrollSideRail />
      <WhatsAppFloatingButton />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}

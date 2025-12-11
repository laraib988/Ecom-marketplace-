import React from 'react';
import Header from '@/layout/Header';
import Footer from '@/layout/Footer';
import HeroSection from '@/components/customer/HeroSection';
import CategoryGrid from '@/components/customer/CategoryGrid';
import FlashSales from '@/components/customer/FlashSales';
import ProductRecommendations from '@/components/customer/ProductRecommendations';
import CartSidebar from '@/components/CartSidebar';

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <CategoryGrid />
        <FlashSales />
        <ProductRecommendations />
      </main>
      <Footer />
      <CartSidebar />
    </div>
  );
};

export default Home;

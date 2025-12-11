import React from 'react';
import { useProducts } from '@/contexts/ProductContext';
import ProductCard from './ProductCard';

const ProductRecommendations = () => {
  const { products } = useProducts();

  // Get first 8 products as recommendations
  const recommendedProducts = products.slice(0, 8);

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Recommended for You</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {recommendedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductRecommendations;

import React, { useState } from 'react';
import { ArrowRight, ArrowUp } from 'lucide-react';
import { Button } from '@/ui/Button';
import { Card, CardContent } from '@/ui/card';
import { useProducts } from '@/contexts/ProductContext';
import { useNavigate } from 'react-router-dom';

const CategoryGrid = () => {
  const { categories, setSelectedCategory } = useProducts();
  const navigate = useNavigate();
  const [showAll, setShowAll] = useState(false);

  const handleCategoryClick = (categoryName) => {
    setSelectedCategory(categoryName);
    navigate(`/products?category=${encodeURIComponent(categoryName)}`);
  };

  const displayedCategories = showAll ? categories : categories.slice(0, 6);

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Shop by Category
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover millions of products across all categories from trusted sellers worldwide
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6 mb-8">
          {displayedCategories.map((category) => (
            <Card
              key={category.id}
              className="group cursor-pointer hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 bg-white border-0 shadow-md"
              onClick={() => handleCategoryClick(category.name)}
            >
              <CardContent className="p-4 text-center">
                <div className="relative overflow-hidden rounded-lg mb-3">
                  <img
                    src={category.image || 'https://placehold.co/150x150?text=Category'}
                    alt={category.name}
                    className="w-full h-24 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                  {category.name}
                </h3>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Categories Button */}
        <div className="text-center">
          <Button
            variant="outline"
            size="lg"
            onClick={() => setShowAll(!showAll)}
            className="group border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
          >
            {showAll ? "Show Less" : "View All Categories"}
            {showAll ? (
              <ArrowUp className="w-5 h-5 ml-2 group-hover:-translate-y-1 transition-transform duration-300" />
            ) : (
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            )}
          </Button>
        </div>

        {/* Featured Categories Highlight */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-8 rounded-2xl">
            <h3 className="text-xl font-bold mb-2">Electronics & Gadgets</h3>
            <p className="text-blue-100 mb-4">Latest tech at unbeatable prices</p>
            <Button
              variant="secondary"
              className="bg-white text-blue-600 hover:bg-gray-100"
              onClick={() => handleCategoryClick('Electronics')}
            >
              Shop Now
            </Button>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-8 rounded-2xl">
            <h3 className="text-xl font-bold mb-2">Fashion & Style</h3>
            <p className="text-orange-100 mb-4">Trending fashion for everyone</p>
            <Button
              variant="secondary"
              className="bg-white text-orange-600 hover:bg-gray-100"
              onClick={() => handleCategoryClick('Fashion')}
            >
              Explore
            </Button>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-8 rounded-2xl">
            <h3 className="text-xl font-bold mb-2">Home & Garden</h3>
            <p className="text-green-100 mb-4">Transform your living space</p>
            <Button
              variant="secondary"
              className="bg-white text-green-600 hover:bg-gray-100"
              onClick={() => handleCategoryClick('Home & Garden')}
            >
              Discover
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;

import React from 'react';
import { ArrowRight, TrendingUp, Star, Award } from 'lucide-react';
import { Button } from '@/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/ui/tabs';
import { useProducts } from '@/contexts/ProductContext';
import { useNavigate } from 'react-router-dom';
import ProductCard from './ProductCard';

const ProductRecommendations = () => {
  const { getFeaturedProducts, products } = useProducts();
  const navigate = useNavigate();
  
  const featuredProducts = getFeaturedProducts();
  // Ensure products exists before filtering to prevent crash if context is empty
  const safeProducts = products || [];
  const trendingProducts = safeProducts.filter(p => p.reviewCount > 500).slice(0, 8);
  const topRatedProducts = safeProducts.filter(p => p.rating >= 4.7).slice(0, 8);

  const sections = [
    {
      id: 'featured',
      title: 'Featured Products',
      icon: <Award className="w-5 h-5" />,
      products: featuredProducts,
      description: 'Hand-picked products just for you'
    },
    {
      id: 'trending',
      title: 'Trending Now',
      icon: <TrendingUp className="w-5 h-5" />,
      products: trendingProducts,
      description: 'What everyone is buying right now'
    },
    {
      id: 'top-rated',
      title: 'Top Rated',
      icon: <Star className="w-5 h-5" />,
      products: topRatedProducts,
      description: 'Highest rated products by customers'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Recommended for You
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover products tailored to your interests and shopping history
          </p>
        </div>

        {/* Tabs for different product sections */}
        <Tabs defaultValue="featured" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8 bg-gray-100 p-1 rounded-lg">
            {sections.map((section) => (
              <TabsTrigger
                key={section.id}
                value={section.id}
                className="flex items-center space-x-2 data-[state=active]:bg-white data-[state=active]:text-blue-600"
              >
                {section.icon}
                <span className="hidden sm:inline">{section.title}</span>
                <span className="sm:hidden">{section.title.split(' ')[0]}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {sections.map((section) => (
            <TabsContent key={section.id} value={section.id}>
              <Card className="border-0 shadow-none">
                <CardHeader className="text-center pb-6">
                  <CardTitle className="flex items-center justify-center space-x-2 text-2xl">
                    {section.icon}
                    <span>{section.title}</span>
                  </CardTitle>
                  <p className="text-gray-600">{section.description}</p>
                </CardHeader>
                <CardContent>
                  {/* Products Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {section.products.length > 0 ? (
                      section.products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                      ))
                    ) : (
                      <div className="col-span-full text-center py-10 text-gray-500">
                        No products found in this category.
                      </div>
                    )}
                  </div>

                  {/* View More Button */}
                  <div className="text-center">
                    <Button 
                      variant="outline" 
                      size="lg"
                      className="group border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
                      onClick={() => navigate('/products')}
                    >
                      View More {section.title}
                      <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>

        {/* Personalized Recommendations Banner */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Get Personalized Recommendations
              </h3>
              <p className="text-blue-100 mb-6">
                Sign up to receive product recommendations based on your browsing history, 
                wishlist, and purchase behavior. Discover products you'll love!
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-white text-blue-600 hover:bg-gray-100"
                  onClick={() => navigate('/register')}
                >
                  Sign Up Now
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white text-white hover:bg-white hover:text-blue-600"
                  onClick={() => navigate('/login')}
                >
                  Already have an account?
                </Button>
              </div>
            </div>
            
            <div className="text-center">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-2xl font-bold">50K+</div>
                  <div className="text-sm text-blue-100">Products</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-2xl font-bold">1M+</div>
                  <div className="text-sm text-blue-100">Happy Customers</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-2xl font-bold">4.8★</div>
                  <div className="text-sm text-blue-100">Average Rating</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-2xl font-bold">24/7</div>
                  <div className="text-sm text-blue-100">Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductRecommendations;

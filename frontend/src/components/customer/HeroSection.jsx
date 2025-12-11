import React from 'react';
import { Search, ArrowRight, Zap, Shield, Truck } from 'lucide-react';
import { Button } from '@/ui/Button';
import { Input } from '@/ui/input';
import { Badge } from '@/ui/Badge';
import { useProducts } from '@/contexts/ProductContext';
import { useNavigate } from 'react-router-dom';
import heroBanner from '@/assets/hero-banner-ecommerce.jpg';

const HeroSection = () => {
  const { setSearchQuery } = useProducts();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get('search');
    setSearchQuery(query);
    navigate('/products');
  };

  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Flash Sales',
      description: 'Up to 70% off'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Buyer Protection',
      description: 'Safe & secure'
    },
    {
      icon: <Truck className="w-6 h-6" />,
      title: 'Free Shipping',
      description: 'On orders $50+'
    }
  ];

  return (
    <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-0 right-0 w-72 h-72 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-4 py-16 lg:py-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <Badge className="mb-4 bg-orange-500 text-white px-4 py-2 text-sm font-medium">
              🔥 Limited Time Offer
            </Badge>
            
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              Discover Amazing
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-400">
                Products
              </span>
              from Trusted Sellers
            </h1>
            
            <p className="text-xl text-blue-100 mb-8 max-w-lg mx-auto lg:mx-0">
              Shop millions of products from verified suppliers worldwide. 
              Best prices, fast shipping, and buyer protection guaranteed.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="mb-8">
              <div className="flex max-w-md mx-auto lg:mx-0">
                <Input
                  name="search"
                  placeholder="Search for anything..."
                  className="rounded-r-none bg-white text-gray-900 border-0 text-lg py-6 px-4"
                />
                <Button 
                  type="submit" 
                  size="lg"
                  className="rounded-l-none bg-orange-500 hover:bg-orange-600 px-8"
                >
                  <Search className="w-5 h-5 mr-2" />
                  Search
                </Button>
              </div>
            </form>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3 text-sm">
                  <div className="flex-shrink-0 w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <div className="text-left">
                    <div className="font-semibold">{feature.title}</div>
                    <div className="text-blue-200">{feature.description}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8 max-w-md mx-auto lg:mx-0">
              <Button 
                size="lg" 
                className="bg-white text-blue-600 hover:bg-gray-100 flex-1"
                onClick={() => navigate('/products')}
              >
                Shop Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-blue-600 flex-1"
                onClick={() => navigate('/become-seller')}
              >
                Become a Seller
              </Button>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative hidden lg:block">
            <div className="relative z-10">
              <img
                src={heroBanner}
                alt="E-commerce products showcase"
                className="w-full h-auto rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-300"
              />
              
              {/* Floating Cards */}
              <div className="absolute -top-4 -left-4 bg-white text-gray-900 p-4 rounded-xl shadow-lg animate-bounce duration-[3000ms]">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-semibold text-sm">1M+ Happy Customers</span>
                </div>
              </div>
              
              <div className="absolute -bottom-4 -right-4 bg-orange-500 text-white p-4 rounded-xl shadow-lg">
                <div className="text-center">
                  <div className="text-2xl font-bold">50K+</div>
                  <div className="text-sm opacity-90">Products</div>
                </div>
              </div>
            </div>

            {/* Background Decoration */}
            <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-pink-400 rounded-2xl transform rotate-6 scale-105 opacity-20"></div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg className="relative block w-full h-12 sm:h-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-white"></path>
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;

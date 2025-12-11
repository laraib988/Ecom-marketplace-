import React, { useState, useEffect } from 'react';
import { Clock, ArrowRight } from 'lucide-react';
import { Button } from '@/ui/Button';
import { Card, CardHeader, CardTitle } from '@/ui/card';
import { useProducts } from '@/contexts/ProductContext';
import { useNavigate } from 'react-router-dom';
import ProductCard from './ProductCard';
import { getTimeRemaining } from '@/utils/helpers';

// Import category images
import electronicsImg from '@/assets/category-electronics.jpg';
import electronicsVariantImg from '@/assets/category-electronics_variant_1.jpg';
import fashionImg from '@/assets/category-fashion.jpg';
import fashionVariantImg from '@/assets/category-fashion_variant_1.jpg';
import homeImg from '@/assets/category-home.jpg';
import homeVariantImg from '@/assets/category-home_variant_1.jpg';
import flashSaleBannerImg from '@/assets/flash-sale-banner.jpg';

const FlashSales = () => {
  const { getFlashSaleProducts } = useProducts();
  const navigate = useNavigate();
  const flashSaleProducts = getFlashSaleProducts();
  
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
    expired: false
  });

  useEffect(() => {
    if (flashSaleProducts.length > 0 && flashSaleProducts[0].flashSaleEndTime) {
      const timer = setInterval(() => {
        const remaining = getTimeRemaining(flashSaleProducts[0].flashSaleEndTime);
        setTimeLeft(remaining);
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [flashSaleProducts]);

  if (!flashSaleProducts || flashSaleProducts.length === 0) {
    return null;
  }

  return (
    <section className="py-16 bg-gradient-to-r from-red-50 to-orange-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <Card className="mb-8 bg-gradient-to-r from-red-500 to-orange-500 text-white border-0">
          <CardHeader>
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center space-x-4 mb-4 md:mb-0">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <CardTitle className="text-2xl lg:text-3xl font-bold">
                    ⚡ Flash Sale
                  </CardTitle>
                  <p className="text-red-100">Limited time offers - Don't miss out!</p>
                </div>
              </div>

              {/* Countdown Timer */}
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className="text-2xl font-bold bg-white/20 rounded-lg px-3 py-2 min-w-[60px]">
                    {timeLeft.hours.toString().padStart(2, '0')}
                  </div>
                  <div className="text-xs mt-1">Hours</div>
                </div>
                <div className="text-xl">:</div>
                <div className="text-center">
                  <div className="text-2xl font-bold bg-white/20 rounded-lg px-3 py-2 min-w-[60px]">
                    {timeLeft.minutes.toString().padStart(2, '0')}
                  </div>
                  <div className="text-xs mt-1">Minutes</div>
                </div>
                <div className="text-xl">:</div>
                <div className="text-center">
                  <div className="text-2xl font-bold bg-white/20 rounded-lg px-3 py-2 min-w-[60px]">
                    {timeLeft.seconds.toString().padStart(2, '0')}
                  </div>
                  <div className="text-xs mt-1">Seconds</div>
                </div>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Flash Sale Banner */}
        <div className="mb-8 relative overflow-hidden rounded-2xl">
          <img
            src={flashSaleBannerImg}
            alt="Electronics Accessories Flash Sale"
            className="w-full h-32 md:h-48 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-red-600/80 to-orange-600/80 flex items-center justify-center">
            <div className="text-center text-white">
              <h3 className="text-2xl md:text-4xl font-bold mb-2">ELECTRONICS ACCESSORIES</h3>
              <p className="text-lg md:text-xl">UP TO 70% OFF - Limited time only!</p>
            </div>
          </div>
        </div>

        {/* Category Banners */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="relative overflow-hidden rounded-xl">
            <img
              src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=200&fit=crop&crop=center"
              alt="Electronics Flash Sale"
              className="w-full h-24 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/80 to-purple-600/80 flex items-center justify-center">
              <div className="text-center text-white">
                <h4 className="text-lg font-bold">Electronics</h4>
                <p className="text-sm">50-70% OFF</p>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=200&fit=crop&crop=center"
              alt="Fashion Flash Sale"
              className="w-full h-24 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-pink-600/80 to-red-600/80 flex items-center justify-center">
              <div className="text-center text-white">
                <h4 className="text-lg font-bold">Fashion</h4>
                <p className="text-sm">40-60% OFF</p>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl">
            <img
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=200&fit=crop&crop=center"
              alt="Home & Living Flash Sale"
              className="w-full h-24 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-green-600/80 to-teal-600/80 flex items-center justify-center">
              <div className="text-center text-white">
                <h4 className="text-lg font-bold">Home & Living</h4>
                <p className="text-sm">30-50% OFF</p>
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {flashSaleProducts.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All Flash Sales */}
        <div className="text-center">
          <Button 
            size="lg"
            className="bg-red-500 hover:bg-red-600 text-white group"
            onClick={() => {
              navigate('/flash-sales');
            }}
          >
            View All Flash Sales
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
          </Button>
        </div>

        {/* Flash Sale Features */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <Card className="text-center p-6 border-red-200 bg-red-50">
            <div className="w-12 h-12 bg-red-500 text-white rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-6 h-6" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Limited Time</h4>
            <p className="text-gray-600 text-sm">Exclusive deals available for a short period only</p>
          </Card>

          <Card className="text-center p-6 border-orange-200 bg-orange-50">
            <div className="w-12 h-12 bg-orange-500 text-white rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-xl font-bold">%</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Huge Discounts</h4>
            <p className="text-gray-600 text-sm">Save up to 70% on premium products</p>
          </Card>

          <Card className="text-center p-6 border-yellow-200 bg-yellow-50">
            <div className="w-12 h-12 bg-yellow-500 text-white rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-xl font-bold">⚡</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Flash Delivery</h4>
            <p className="text-gray-600 text-sm">Express shipping on flash sale items</p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default FlashSales;

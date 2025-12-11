import React, { useState } from 'react';
import { Star, Heart, ShoppingCart, Eye, Zap } from 'lucide-react';
import { Button } from '@/ui/Button';
import { Badge } from '@/ui/Badge';
import { Card, CardContent } from '@/ui/card';
import { useCart } from '@/contexts/CartContext';
import { useNavigate } from 'react-router-dom';
import { formatPrice, calculateDiscount } from '@/utils/helpers';
import ProductModal from '@/components/ProductModal';

// Import category images for fallback
import categoryElectronicsImg from '@/assets/category-electronics.jpg';
import categoryFashionImg from '@/assets/category-fashion.jpg';
import categoryHomeImg from '@/assets/category-home.jpg';

const ProductCard = ({ product, className = '', viewMode = 'grid' }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    setShowModal(true);
  };

  const handleBuyNow = (e) => {
    e.stopPropagation();
    // Create instant order for Buy Now
    const instantOrder = {
      id: `instant-${Date.now()}`,
      items: [{
        ...product,
        quantity: 1,
        totalPrice: product.price
      }],
      subtotal: product.price,
      isInstantOrder: true,
      timestamp: Date.now()
    };
    localStorage.setItem('instantOrder', JSON.stringify(instantOrder));
    navigate('/checkout?instant=true');
  };

  const handleViewProduct = () => {
    navigate(`/product/${product.id}`);
  };

  const discountPercentage = product.originalPrice
    ? calculateDiscount(product.originalPrice, product.price)
    : 0;

  // Function to get relevant fallback image based on category
  const getFallbackImage = (category) => {
    switch (category?.toLowerCase()) {
      case 'electronics':
        return categoryElectronicsImg;
      case 'fashion':
        return categoryFashionImg;
      case 'home & garden':
        return categoryHomeImg;
      default:
        return 'https://placehold.co/400x400?text=No+Image';
    }
  };

  if (viewMode === 'list') {
    return (
      <Card
        className={`group cursor-pointer hover:shadow-xl transition-all duration-300 bg-white ${className}`}
        onClick={handleViewProduct}
      >
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="relative w-32 h-32 flex-shrink-0">
              <img
                src={product.images?.[0] || getFallbackImage(product.category)}
                alt={product.name}
                className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
              />

              {/* Badges */}
              <div className="absolute top-1 left-1 flex flex-col gap-1">
                {product.isFlashSale && (
                  <Badge className="bg-red-500 text-white text-xs">
                    Flash Sale
                  </Badge>
                )}
                {discountPercentage > 0 && (
                  <Badge className="bg-orange-500 text-white text-xs">
                    -{discountPercentage}%
                  </Badge>
                )}
              </div>
            </div>

            <div className="flex-1 min-w-0">
              {/* Supplier */}
              <p className="text-xs text-gray-500 mb-1">{product.supplierName}</p>

              {/* Product Name */}
              <h3 className="font-semibold text-gray-900 mb-2 text-lg group-hover:text-blue-600 transition-colors duration-300">
                {product.name}
              </h3>

              {/* Rating */}
              <div className="flex items-center mb-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600 ml-2">
                  ({product.reviewCount})
                </span>
              </div>

              {/* Description */}
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                {product.description}
              </p>

              {/* Price and Actions */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-bold text-gray-900">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && product.originalPrice > product.price && (
                    <span className="text-sm text-gray-500 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>

                <div className="flex items-center space-x-2">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={(e) => {
                      e.stopPropagation();
                      // Add to wishlist logic
                    }}
                  >
                    <Heart className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    onClick={handleAddToCart}
                    disabled={product.stock === 0}
                  >
                    <ShoppingCart className="w-4 h-4 mr-1" />
                    Add to Cart
                  </Button>
                </div>
              </div>

              {/* Stock Status */}
              <div className="mt-2 text-xs">
                {product.stock > 0 ? (
                  <span className="text-green-600">In Stock ({product.stock} available)</span>
                ) : (
                  <span className="text-red-600">Out of Stock</span>
                )}
              </div>

              {/* Flash Sale Timer */}
              {product.isFlashSale && product.flashSaleEndTime && (
                <div className="mt-2 p-2 bg-red-50 rounded-md">
                  <p className="text-xs text-red-600 font-medium">
                    Flash Sale ends soon!
                  </p>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Grid view (default)
  return (
    <>
      <Card
        className={`group cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-white ${className}`}
        onClick={handleViewProduct}
      >
        <CardContent className="p-0">
          {/* Image Container */}
          <div className="relative overflow-hidden rounded-t-lg">
            <img
              src={product.images?.[0] || getFallbackImage(product.category)}
              alt={product.name}
              className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
            />

            {/* Badges */}
            <div className="absolute top-2 left-2 flex flex-col gap-1">
              {product.isFlashSale && (
                <Badge className="bg-red-500 text-white text-xs">
                  Flash Sale
                </Badge>
              )}
              {discountPercentage > 0 && (
                <Badge className="bg-orange-500 text-white text-xs">
                  -{discountPercentage}%
                </Badge>
              )}
              {product.stock < 10 && product.stock > 0 && (
                <Badge variant="destructive" className="text-xs">
                  Low Stock
                </Badge>
              )}
            </div>

            {/* Action Buttons */}
            <div className="absolute top-2 right-2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Button
                size="icon"
                variant="secondary"
                className="w-8 h-8 bg-white/90 hover:bg-white"
                onClick={(e) => {
                  e.stopPropagation();
                  // Add to wishlist logic
                }}
              >
                <Heart className="w-4 h-4" />
              </Button>
              <Button
                size="icon"
                variant="secondary"
                className="w-8 h-8 bg-white/90 hover:bg-white"
                onClick={(e) => {
                  e.stopPropagation();
                  handleViewProduct();
                }}
              >
                <Eye className="w-4 h-4" />
              </Button>
            </div>

            {/* Quick Add to Cart */}
            <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Button
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Add to Cart
              </Button>
            </div>
          </div>

          {/* Product Info */}
          <div className="p-4">
            {/* Supplier */}
            <p className="text-xs text-gray-500 mb-1">{product.supplierName}</p>

            {/* Product Name */}
            <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
              {product.name}
            </h3>

            {/* Rating */}
            <div className="flex items-center mb-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600 ml-2">
                ({product.reviewCount})
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-lg font-bold text-gray-900">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-sm text-gray-500 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>

              {/* Stock Status */}
              <div className="text-xs text-gray-500">
                {product.stock > 0 ? (
                  <span className="text-green-600">In Stock</span>
                ) : (
                  <span className="text-red-600">Out of Stock</span>
                )}
              </div>
            </div>

            {/* Buy Now Button - Daraz Style */}
            <div className="mt-3">
              <Button
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2"
                onClick={handleBuyNow}
                disabled={product.stock === 0}
              >
                <Zap className="w-4 h-4 mr-2" />
                Buy Now
              </Button>
            </div>

            {/* Flash Sale Timer */}
            {product.isFlashSale && product.flashSaleEndTime && (
              <div className="mt-2 p-2 bg-red-50 rounded-md">
                <p className="text-xs text-red-600 font-medium">
                  Flash Sale ends soon!
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <ProductModal
        product={product}
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
    </>
  );
};

export default ProductCard;

import React, { useState } from 'react';
import { X, Star, ShoppingCart, Heart, Share2, Plus, Minus, Zap } from 'lucide-react';
import { Button } from '@/ui/Button';
import { Badge } from '@/ui/Badge';
import { useCart } from '@/contexts/CartContext';
import { useNavigate } from 'react-router-dom';
import { formatPrice, calculateDiscount } from '@/utils/helpers';

// Import category images for fallback
import categoryElectronicsImg from '@/assets/category-electronics.jpg';
import categoryFashionImg from '@/assets/category-fashion.jpg';
import categoryHomeImg from '@/assets/category-home.jpg';

const ProductModal = ({ product, isOpen, onClose }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!isOpen || !product) return null;

  const discountPercentage = product.originalPrice
    ? calculateDiscount(product.originalPrice, product.price)
    : 0;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    onClose();
  };

  const handleBuyNow = () => {
    // Create instant order for Buy Now
    const instantOrder = {
      items: [{ ...product, quantity }],
      subtotal: product.price * quantity,
      timestamp: Date.now(), // Add timestamp for tracking
    };
    localStorage.setItem('instantOrder', JSON.stringify(instantOrder));
    onClose();
    navigate('/checkout?instant=true');
  };

  const handleViewFullDetails = () => {
    onClose();
    navigate(`/product/${product.id}`);
  };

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
        return 'https://placehold.co/600x600?text=No+Image';
    }
  };

  const images = product.images && product.images.length > 0 ? product.images : [getFallbackImage(product.category)];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">{product.name}</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-6">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Product Images */}
            <div>
              <div className="mb-4">
                <img
                  src={images[selectedImage]}
                  alt={product.name}
                  className="w-full h-96 object-cover rounded-lg border"
                />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className={`w-full h-20 object-cover rounded-md cursor-pointer border-2 ${
                      selectedImage === index ? 'border-blue-600' : 'border-gray-200'
                    }`}
                    onClick={() => setSelectedImage(index)}
                  />
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              {/* Badges */}
              <div className="flex space-x-2 mb-4">
                {product.isFlashSale && (
                  <Badge className="bg-red-500 text-white">Flash Sale</Badge>
                )}
                {discountPercentage > 0 && (
                  <Badge className="bg-orange-500 text-white">-{discountPercentage}%</Badge>
                )}
              </div>

              <h1 className="text-2xl font-bold text-gray-900 mb-4">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center space-x-4 mb-4">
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
                <span className="text-gray-600">
                  {product.rating} ({product.reviewCount} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="mb-4">
                <div className="flex items-center space-x-4">
                  <span className="text-2xl font-bold text-gray-900">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-lg text-gray-500 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>
                {product.originalPrice && (
                  <p className="text-green-600 font-medium mt-1">
                    You save {formatPrice(product.originalPrice - product.price)}
                  </p>
                )}
              </div>

              {/* Supplier */}
              <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">Sold by</p>
                <p className="font-semibold text-gray-900">{product.supplierName}</p>
              </div>

              {/* Description */}
              <div className="mb-4">
                <p className="text-gray-700 text-sm leading-relaxed">{product.description}</p>
              </div>

              {/* Quantity Selector */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center border rounded-md">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <span className="px-4 py-2 text-center min-w-[60px]">{quantity}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      disabled={quantity >= product.stock}
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  <span className="text-sm text-gray-600">
                    {product.stock} items available
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                {/* Buy Now Button - Daraz Style */}
                <Button
                  size="lg"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold"
                  onClick={handleBuyNow}
                  disabled={product.stock === 0}
                >
                  <Zap className="w-5 h-5 mr-2" />
                  Buy Now
                </Button>

                <div className="flex space-x-4">
                  <Button
                    size="lg"
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                    onClick={handleAddToCart}
                    disabled={product.stock === 0}
                  >
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Add to Cart
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="flex-1"
                    onClick={handleViewFullDetails}
                  >
                    View Full Details
                  </Button>
                </div>

                <div className="flex space-x-2">
                  <Button variant="outline" size="lg" className="flex-1">
                    <Heart className="w-4 h-4 mr-2" />
                    Add to Wishlist
                  </Button>
                  <Button variant="outline" size="icon">
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;

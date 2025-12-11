import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ShoppingCart, Plus, Minus, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/ui/Button';
import { useCart } from '@/contexts/CartContext';
import { formatPrice } from '@/utils/helpers';

// Import category images for fallback
import categoryElectronicsImg from '@/assets/category-electronics.jpg';
import categoryFashionImg from '@/assets/category-fashion.jpg';
import categoryHomeImg from '@/assets/category-home.jpg';

const CartSidebar = () => {
  const navigate = useNavigate();
  const { cartItems, isCartOpen, toggleCart, removeFromCart, updateQuantity, getCartTotal } = useCart();
  const [expandedItems, setExpandedItems] = useState(new Set());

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

  const toggleItemDetails = (itemId) => {
    setExpandedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={toggleCart}
      />

      {/* Sidebar */}
      <div className="relative ml-auto w-full max-w-md bg-white shadow-xl">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold flex items-center">
            <ShoppingCart className="w-5 h-5 mr-2" />
            Shopping Cart ({cartItems.length})
          </h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleCart}
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 max-h-[calc(100vh-200px)]">
          {cartItems.length === 0 ? (
            <div className="text-center py-8">
              <ShoppingCart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">Your cart is empty</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="border-b pb-4">
                  <div className="flex items-center space-x-4">
                    <img
                      src={item.images?.[0] || getFallbackImage(item.category)}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium text-sm">{item.name}</h3>
                      <p className="text-gray-600 text-sm">{formatPrice(item.price)}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="w-6 h-6"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span className="text-sm w-8 text-center">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="w-6 h-6"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                    <div className="flex flex-col space-y-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => toggleItemDetails(item.id)}
                        className="w-6 h-6"
                      >
                        {expandedItems.has(item.id) ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-700 w-6 h-6"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  {expandedItems.has(item.id) && (
                    <div className="mt-4 p-3 bg-gray-50 rounded-md">
                      <p className="text-xs text-gray-600 mb-2">Supplier: {item.supplierName}</p>
                      <p className="text-xs text-gray-600 mb-2">Description: {item.description || 'No description available'}</p>
                      <p className="text-xs text-gray-600 mb-2">Stock: {item.stock} available</p>
                      {item.specifications && (
                        <div className="text-xs text-gray-600">
                          <p className="font-medium mb-1">Specifications:</p>
                          <ul className="list-disc list-inside">
                            {Object.entries(item.specifications).map(([key, value]) => (
                              <li key={key}>{key}: {value}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="border-t p-4">
            <div className="flex justify-between items-center mb-4">
              <span className="font-semibold">Total:</span>
              <span className="font-bold text-lg">{formatPrice(getCartTotal())}</span>
            </div>
            <Button
              className="w-full bg-blue-600 hover:bg-blue-700"
              onClick={() => {
                toggleCart(); // Close the cart sidebar
                navigate('/checkout'); // Navigate to checkout page
              }}
            >
              Checkout
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartSidebar;

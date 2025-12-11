import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu, Heart, MapPin } from 'lucide-react';
import { Button } from '@/ui/button';
import { Input } from '@/ui/input';
import { Badge } from '@/ui/badge';
import { Sheet, SheetContent, SheetTrigger } from '@/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/ui/dropdown-menu';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { useProducts } from '@/contexts/ProductContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const { getCartItemCount, openCart } = useCart();
  const { categories, setSearchQuery, setSelectedCategory } = useProducts();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get('search');
    if (query) {
      setSearchQuery(query);
      navigate('/products');
    }
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    navigate('/products');
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-blue-600 text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              <MapPin className="w-4 h-4 mr-1" />
              Free shipping on orders over $50
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span>24/7 Customer Support</span>
            <span>|</span>
            <span>Track Your Order</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">M</span>
            </div>
            <span className="text-2xl font-bold text-gray-800">MarketPlace</span>
          </Link>

          {/* Search Bar - Desktop */}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 max-w-2xl mx-8"
          >
            <div className="flex w-full">
              <Input
                name="search"
                placeholder="Search for products, brands, and more..."
                className="rounded-r-none border-r-0 focus:ring-2 focus:ring-blue-500"
              />
              <Button
                type="submit"
                className="rounded-l-none bg-orange-500 hover:bg-orange-600"
              >
                <Search className="w-5 h-5" />
              </Button>
            </div>
          </form>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {/* Wishlist */}
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Heart className="w-6 h-6" />
            </Button>

            {/* Cart */}
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={() => openCart()}
            >
              <ShoppingCart className="w-6 h-6" />
              {getCartItemCount() > 0 && (
                <Badge className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs">
                  {getCartItemCount()}
                </Badge>
              )}
            </Button>

            {/* User Menu */}
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center space-x-2">
                    <User className="w-6 h-6" />
                    <span className="hidden md:block">{user.name}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem onClick={() => navigate('/profile')}>
                    My Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('/orders')}>
                    My Orders
                  </DropdownMenuItem>
                  {(user.role === 'supplier' || user.role === 'admin') && (
                    <DropdownMenuItem onClick={() => navigate(user.role === 'admin' ? '/admin/supplier-dashboard' : '/supplier')}>
                      Supplier Dashboard
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem onClick={logout}>Logout</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center space-x-2">
                <Button variant="ghost" onClick={() => navigate('/login')}>
                  Login
                </Button>
                <Button
                  onClick={() => navigate('/register')}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Sign Up
                </Button>
              </div>
            )}

            {/* Mobile Menu */}
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex flex-col space-y-4 mt-8">
                  {/* Mobile Search */}
                  <form onSubmit={handleSearch} className="flex">
                    <Input
                      name="search"
                      placeholder="Search products..."
                      className="rounded-r-none"
                    />
                    <Button
                      type="submit"
                      className="rounded-l-none bg-orange-500"
                    >
                      <Search className="w-4 h-4" />
                    </Button>
                  </form>

                  {/* Categories */}
                  <div>
                    <h3 className="font-semibold mb-2">Categories</h3>
                    <div className="space-y-2">
                      {categories.map((category) => (
                        <Button
                          key={category.id}
                          variant="ghost"
                          className="w-full justify-start"
                          onClick={() => {
                            handleCategoryClick(category.name);
                            setIsMenuOpen(false);
                          }}
                        >
                          {category.name}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Categories Bar - Desktop */}
      <div className="hidden md:block bg-gray-50 border-t">
        <div className="container mx-auto px-4 py-2">
          <div className="flex items-center space-x-8">
            <span className="font-medium text-gray-700">Categories:</span>
            {categories.slice(0, 6).map((category) => (
              <Button
                key={category.id}
                variant="ghost"
                className="text-gray-600 hover:text-blue-600"
                onClick={() => handleCategoryClick(category.name)}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
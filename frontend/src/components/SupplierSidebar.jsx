import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  BarChart3,
  Menu,
  X,
  LogOut,
  User,
  Settings,
  Bell,
  MessageSquare,
  FileText
} from 'lucide-react';
import { Button } from '@/ui/Button';
import { Badge } from '@/ui/badge';
import { useAuth } from '@/contexts/AuthContext';

const SupplierSidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  // Mock user for testing if no user is logged in
  const mockUser = {
    id: 'test-supplier-1',
    email: 'supplier@test.com',
    name: 'Test Supplier',
    role: 'supplier'
  };

  const currentUser = user || mockUser;

  const navigationItems = [
    {
      name: 'Dashboard',
      href: '/supplier',
      icon: LayoutDashboard,
      description: 'Overview & Analytics'
    },
    {
      name: 'Products',
      href: '/supplier/products',
      icon: Package,
      description: 'Manage Inventory'
    },
    {
      name: 'Orders',
      href: '/supplier/orders',
      icon: ShoppingCart,
      description: 'Order Management',
      badge: '5' // Mock pending orders count
    },
    {
      name: 'Analytics',
      href: '/supplier/analytics',
      icon: BarChart3,
      description: 'Performance Insights'
    }
  ];

  const quickActions = [
    {
      name: 'Messages',
      href: '/supplier/messages',
      icon: MessageSquare,
      badge: '2'
    },
    {
      name: 'Notifications',
      href: '/supplier/notifications',
      icon: Bell,
      badge: '3'
    }
  ];

  const isActive = (href) => {
    return location.pathname === href;
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      {/* Mobile Overlay */}
      {!isCollapsed && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsCollapsed(true)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed left-0 top-0 h-full bg-white shadow-lg border-r border-gray-200 z-50
        transition-all duration-300 ease-in-out
        ${isCollapsed ? '-translate-x-full md:translate-x-0 md:w-16' : 'translate-x-0 w-64'}
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          {!isCollapsed && (
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-800">Seller Hub</h2>
                <p className="text-xs text-gray-500">Manage your store</p>
              </div>
            </div>
          )}

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="text-gray-500 hover:text-gray-700"
          >
            {isCollapsed ? <Menu className="w-5 h-5" /> : <X className="w-5 h-5" />}
          </Button>
        </div>

        {/* User Info */}
        <div className="p-4 border-b border-gray-200">
          {currentUser && (
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-blue-600" />
              </div>
              {!isCollapsed && (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{currentUser.name}</p>
                  <p className="text-xs text-gray-500">Seller Account</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.name}
                to={item.href}
                className={`
                  flex items-center space-x-3 px-3 py-3 rounded-lg transition-colors
                  ${active
                    ? 'bg-orange-50 text-orange-700 border-r-2 border-orange-500'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                  }
                `}
                title={isCollapsed ? item.name : ''}
              >
                <Icon className={`w-5 h-5 ${active ? 'text-orange-600' : 'text-gray-500'}`} />
                {!isCollapsed && (
                  <>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium truncate">{item.name}</span>
                        {item.badge && (
                          <Badge className="bg-red-100 text-red-800 text-xs ml-2">
                            {item.badge}
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 truncate">{item.description}</p>
                    </div>
                  </>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Quick Actions */}
        {!isCollapsed && (
          <div className="px-4 py-4 border-t border-gray-200">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Quick Actions
            </h3>
            <div className="space-y-1">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <Link
                    key={action.name}
                    to={action.href}
                    className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                  >
                    <Icon className="w-4 h-4 text-gray-500" />
                    <span className="text-sm">{action.name}</span>
                    {action.badge && (
                      <Badge className="bg-blue-100 text-blue-800 text-xs ml-auto">
                        {action.badge}
                      </Badge>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="p-4 border-t border-gray-200">
          <div className="space-y-2">
            {!isCollapsed && (
              <Link
                to="/profile"
                className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors"
              >
                <Settings className="w-4 h-4 text-gray-500" />
                <span className="text-sm">Settings</span>
              </Link>
            )}

            <Button
              onClick={handleLogout}
              variant="ghost"
              className={`w-full justify-start text-gray-700 hover:bg-red-50 hover:text-red-700 ${
                isCollapsed ? 'px-3' : 'px-3'
              }`}
              title={isCollapsed ? 'Logout' : ''}
            >
              <LogOut className="w-4 h-4" />
              {!isCollapsed && <span className="ml-3">Logout</span>}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Toggle Button */}
      <Button
        variant="outline"
        size="icon"
        className="fixed top-4 left-4 z-30 md:hidden bg-white shadow-lg"
        onClick={() => setIsCollapsed(false)}
      >
        <Menu className="w-5 h-5" />
      </Button>
    </>
  );
};

export default SupplierSidebar;

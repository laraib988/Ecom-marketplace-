import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'sonner';

const SupplierContext = createContext(undefined);

export const useSupplier = () => {
  const context = useContext(SupplierContext);
  if (context === undefined) {
    throw new Error('useSupplier must be used within a SupplierProvider');
  }
  return context;
};

export const SupplierProvider = ({ children }) => {
  // Products state
  const [supplierProducts, setSupplierProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);

  // Orders state
  const [supplierOrders, setSupplierOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);

  // Promotions state
  const [promotions, setPromotions] = useState([]);
  const [promotionsLoading, setPromotionsLoading] = useState(true);

  // Payments state
  const [payments, setPayments] = useState([]);
  const [paymentsLoading, setPaymentsLoading] = useState(true);

  // Analytics state
  const [analytics, setAnalytics] = useState(null);
  const [analyticsLoading, setAnalyticsLoading] = useState(true);

  // Load data from localStorage on mount
  useEffect(() => {
    loadSupplierData();
  }, []);

  const loadSupplierData = () => {
    try {
      // Load products
      const savedProducts = localStorage.getItem('supplierProducts');
      if (savedProducts) {
        setSupplierProducts(JSON.parse(savedProducts));
      } else {
        // Initialize with mock data
        const mockProducts = [
          {
            id: '1',
            name: 'iPhone 15 Pro Max',
            price: 1199,
            originalPrice: 1299,
            stock: 15,
            category: 'Electronics',
            status: 'active',
            rating: 4.8,
            reviews: 245,
            sales: 89,
            images: ['/api/placeholder/300/300'],
            description: 'Latest iPhone with advanced features',
            sku: 'IPH15PM-128',
            weight: '221g',
            dimensions: '159.9 x 76.7 x 8.25 mm',
            tags: ['smartphone', 'apple', 'premium'],
            createdAt: '2024-01-15',
            lastUpdated: '2024-01-20'
          },
          {
            id: '2',
            name: 'Nike Air Max 270',
            price: 150,
            originalPrice: 180,
            stock: 8,
            category: 'Fashion',
            status: 'active',
            rating: 4.6,
            reviews: 156,
            sales: 67,
            images: ['/api/placeholder/300/300'],
            description: 'Comfortable running shoes with Air Max technology',
            sku: 'NAM270-BLK',
            weight: '304g',
            dimensions: 'N/A',
            tags: ['shoes', 'nike', 'running'],
            createdAt: '2024-01-10',
            lastUpdated: '2024-01-18'
          },
          {
            id: '3',
            name: 'Sony WH-1000XM5',
            price: 399,
            originalPrice: 449,
            stock: 3,
            category: 'Electronics',
            status: 'low_stock',
            rating: 4.9,
            reviews: 312,
            sales: 134,
            images: ['/api/placeholder/300/300'],
            description: 'Premium wireless noise-canceling headphones',
            sku: 'SWH1000XM5-BLK',
            weight: '250g',
            dimensions: 'N/A',
            tags: ['headphones', 'sony', 'wireless'],
            createdAt: '2024-01-08',
            lastUpdated: '2024-01-22'
          },
          {
            id: '4',
            name: 'MacBook Pro 16"',
            price: 2499,
            originalPrice: 2699,
            stock: 5,
            category: 'Electronics',
            status: 'active',
            rating: 4.7,
            reviews: 98,
            sales: 23,
            images: ['/api/placeholder/300/300'],
            description: 'Powerful laptop for professionals',
            sku: 'MBP16-M2-512',
            weight: '2.15 kg',
            dimensions: '355.7 x 248.1 x 16.8 mm',
            tags: ['laptop', 'apple', 'professional'],
            createdAt: '2024-01-05',
            lastUpdated: '2024-01-19'
          },
          {
            id: '5',
            name: 'Wireless Earbuds',
            price: 79,
            originalPrice: 99,
            stock: 0,
            category: 'Electronics',
            status: 'draft',
            rating: 0,
            reviews: 0,
            sales: 0,
            images: [],
            description: 'High-quality wireless earbuds with noise cancellation',
            sku: 'WE-PRO-BLK',
            weight: '45g',
            dimensions: 'N/A',
            tags: ['earbuds', 'wireless', 'audio'],
            createdAt: '2024-01-25',
            lastUpdated: '2024-01-25'
          }
        ];
        setSupplierProducts(mockProducts);
        localStorage.setItem('supplierProducts', JSON.stringify(mockProducts));
      }

      // Load orders
      const savedOrders = localStorage.getItem('supplierOrders');
      if (savedOrders) {
        setSupplierOrders(JSON.parse(savedOrders));
      } else {
        const mockOrders = [
          {
            id: '1',
            customer: 'John Doe',
            email: 'john.doe@email.com',
            phone: '+1-555-0123',
            location: 'New York, NY',
            coordinates: { lat: 40.7128, lng: -74.0060 },
            product: 'iPhone 15 Pro Max',
            category: 'Electronics',
            amount: 1199,
            commission: 143.88,
            netIncome: 1055.12,
            status: 'pending',
            date: '2024-01-15',
            trackingNumber: '',
            estimatedDelivery: '2024-01-20',
            shippingAddress: '123 Main St, New York, NY 10001'
          },
          {
            id: '2',
            customer: 'Jane Smith',
            email: 'jane.smith@email.com',
            phone: '+1-555-0456',
            location: 'Los Angeles, CA',
            coordinates: { lat: 34.0522, lng: -118.2437 },
            product: 'Nike Air Max 270',
            category: 'Fashion',
            amount: 150,
            commission: 18,
            netIncome: 132,
            status: 'confirmed',
            date: '2024-01-14',
            trackingNumber: 'TRK123456789',
            estimatedDelivery: '2024-01-18',
            shippingAddress: '456 Oak Ave, Los Angeles, CA 90210'
          },
          {
            id: '3',
            customer: 'Mike Johnson',
            email: 'mike.johnson@email.com',
            phone: '+1-555-0789',
            location: 'Chicago, IL',
            coordinates: { lat: 41.8781, lng: -87.6298 },
            product: 'Sony WH-1000XM5',
            category: 'Electronics',
            amount: 399,
            commission: 47.88,
            netIncome: 351.12,
            status: 'shipped',
            date: '2024-01-13',
            trackingNumber: 'TRK987654321',
            estimatedDelivery: '2024-01-17',
            shippingAddress: '789 Pine St, Chicago, IL 60601'
          },
          {
            id: '4',
            customer: 'Sarah Wilson',
            email: 'sarah.wilson@email.com',
            phone: '+1-555-0321',
            location: 'Houston, TX',
            coordinates: { lat: 29.7604, lng: -95.3698 },
            product: 'iPhone 15 Pro Max',
            category: 'Electronics',
            amount: 1199,
            commission: 143.88,
            netIncome: 1055.12,
            status: 'delivered',
            date: '2024-01-12',
            trackingNumber: 'TRK456789123',
            estimatedDelivery: '2024-01-16',
            shippingAddress: '321 Elm St, Houston, TX 77001'
          },
          {
            id: '5',
            customer: 'Tom Brown',
            email: 'tom.brown@email.com',
            phone: '+1-555-0654',
            location: 'Phoenix, AZ',
            coordinates: { lat: 33.4484, lng: -112.0740 },
            product: 'MacBook Pro 16"',
            category: 'Electronics',
            amount: 2499,
            commission: 299.88,
            netIncome: 2199.12,
            status: 'cancelled',
            date: '2024-01-11',
            trackingNumber: '',
            estimatedDelivery: '',
            shippingAddress: '654 Cedar St, Phoenix, AZ 85001'
          }
        ];
        setSupplierOrders(mockOrders);
        localStorage.setItem('supplierOrders', JSON.stringify(mockOrders));
      }

      // Load promotions
      const savedPromotions = localStorage.getItem('supplierPromotions');
      if (savedPromotions) {
        setPromotions(JSON.parse(savedPromotions));
      } else {
        const mockPromotions = [
          {
            id: '1',
            name: 'Winter Sale 2024',
            type: 'percentage',
            value: 25,
            status: 'active',
            startDate: '2024-01-01',
            endDate: '2024-01-31',
            products: ['iPhone 15 Pro Max', 'Sony WH-1000XM5'],
            usageCount: 145,
            maxUsage: 500,
            revenue: 18500,
            description: '25% off on selected electronics'
          },
          {
            id: '2',
            name: 'Flash Sale - Nike Shoes',
            type: 'fixed',
            value: 20,
            status: 'active',
            startDate: '2024-01-15',
            endDate: '2024-01-16',
            products: ['Nike Air Max 270'],
            usageCount: 23,
            maxUsage: 50,
            revenue: 690,
            description: '$20 off on Nike Air Max 270'
          },
          {
            id: '3',
            name: 'New Year Bundle',
            type: 'bundle',
            value: 15,
            status: 'scheduled',
            startDate: '2024-01-25',
            endDate: '2024-02-01',
            products: ['iPhone 15 Pro Max', 'Sony WH-1000XM5'],
            usageCount: 0,
            maxUsage: 100,
            revenue: 0,
            description: 'Buy iPhone + Headphones and save 15%'
          }
        ];
        setPromotions(mockPromotions);
        localStorage.setItem('supplierPromotions', JSON.stringify(mockPromotions));
      }

      // Load payments
      const savedPayments = localStorage.getItem('supplierPayments');
      if (savedPayments) {
        setPayments(JSON.parse(savedPayments));
      } else {
        const mockPayments = [
          {
            id: '1',
            date: '2024-01-15',
            amount: 1055.12,
            commission: 143.88,
            status: 'completed',
            method: 'Bank Transfer',
            orderId: '1',
            description: 'Payment for iPhone 15 Pro Max order'
          },
          {
            id: '2',
            date: '2024-01-14',
            amount: 132,
            commission: 18,
            status: 'completed',
            method: 'PayPal',
            orderId: '2',
            description: 'Payment for Nike Air Max 270 order'
          },
          {
            id: '3',
            date: '2024-01-13',
            amount: 351.12,
            commission: 47.88,
            status: 'pending',
            method: 'Bank Transfer',
            orderId: '3',
            description: 'Payment for Sony WH-1000XM5 order'
          }
        ];
        setPayments(mockPayments);
        localStorage.setItem('supplierPayments', JSON.stringify(mockPayments));
      }

      // Load analytics
      const savedAnalytics = localStorage.getItem('supplierAnalytics');
      if (savedAnalytics) {
        setAnalytics(JSON.parse(savedAnalytics));
      } else {
        const mockAnalytics = {
          totalRevenue: 45680,
          revenueGrowth: 12.5,
          totalOrders: 342,
          ordersGrowth: 8.2,
          totalCustomers: 156,
          customersGrowth: 15.3,
          averageOrderValue: 133.5,
          conversionRate: 3.2,
          returnRate: 2.1,
          topProductsCount: 5,
          lowStockProducts: 8,
          pendingOrders: 12,
          totalCommission: 5481.6,
          commissionGrowth: 10.8,
          remainingBalance: 2450,
          commissionRate: 12
        };
        setAnalytics(mockAnalytics);
        localStorage.setItem('supplierAnalytics', JSON.stringify(mockAnalytics));
      }

    } catch (error) {
      console.error('Error loading supplier data:', error);
      toast.error('Failed to load supplier data');
    } finally {
      setProductsLoading(false);
      setOrdersLoading(false);
      setPromotionsLoading(false);
      setPaymentsLoading(false);
      setAnalyticsLoading(false);
    }
  };

  // Product CRUD operations
  const addProduct = (productData) => {
    try {
      const newProduct = {
        ...productData,
        id: Date.now().toString(),
        status: 'pending_approval',
        createdAt: new Date().toISOString(),
        lastUpdated: new Date().toISOString(),
        sales: 0,
        rating: 0,
        reviews: 0
      };

      const updatedProducts = [...supplierProducts, newProduct];
      setSupplierProducts(updatedProducts);
      localStorage.setItem('supplierProducts', JSON.stringify(updatedProducts));

      toast.success('Product added successfully! Pending approval.');
      return newProduct;
    } catch (error) {
      console.error('Error adding product:', error);
      toast.error('Failed to add product');
      return null;
    }
  };

  const updateProduct = (productId, updatedData) => {
    try {
      const updatedProducts = supplierProducts.map(product =>
        product.id === productId
          ? { ...product, ...updatedData, lastUpdated: new Date().toISOString() }
          : product
      );

      setSupplierProducts(updatedProducts);
      localStorage.setItem('supplierProducts', JSON.stringify(updatedProducts));

      toast.success('Product updated successfully!');
      return true;
    } catch (error) {
      console.error('Error updating product:', error);
      toast.error('Failed to update product');
      return false;
    }
  };

  const deleteProduct = (productId) => {
    try {
      const updatedProducts = supplierProducts.filter(product => product.id !== productId);
      setSupplierProducts(updatedProducts);
      localStorage.setItem('supplierProducts', JSON.stringify(updatedProducts));

      toast.success('Product deleted successfully!');
      return true;
    } catch (error) {
      console.error('Error deleting product:', error);
      toast.error('Failed to delete product');
      return false;
    }
  };

  // Order CRUD operations
  const updateOrderStatus = (orderId, newStatus) => {
    try {
      const updatedOrders = supplierOrders.map(order =>
        order.id === orderId
          ? {
              ...order,
              status: newStatus,
              trackingNumber: newStatus === 'shipped' ? `TRK${Date.now()}` : order.trackingNumber,
              estimatedDelivery: newStatus === 'shipped' ? new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] : order.estimatedDelivery
            }
          : order
      );

      setSupplierOrders(updatedOrders);
      localStorage.setItem('supplierOrders', JSON.stringify(updatedOrders));

      toast.success(`Order status updated to ${newStatus}!`);
      return true;
    } catch (error) {
      console.error('Error updating order status:', error);
      toast.error('Failed to update order status');
      return false;
    }
  };

  // Promotion CRUD operations
  const addPromotion = (promotionData) => {
    try {
      const newPromotion = {
        ...promotionData,
        id: Date.now().toString(),
        usageCount: 0,
        revenue: 0,
        status: 'scheduled'
      };

      const updatedPromotions = [...promotions, newPromotion];
      setPromotions(updatedPromotions);
      localStorage.setItem('supplierPromotions', JSON.stringify(updatedPromotions));

      toast.success('Promotion created successfully!');
      return newPromotion;
    } catch (error) {
      console.error('Error adding promotion:', error);
      toast.error('Failed to create promotion');
      return null;
    }
  };

  const updatePromotion = (promotionId, updatedData) => {
    try {
      const updatedPromotions = promotions.map(promotion =>
        promotion.id === promotionId ? { ...promotion, ...updatedData } : promotion
      );

      setPromotions(updatedPromotions);
      localStorage.setItem('supplierPromotions', JSON.stringify(updatedPromotions));

      toast.success('Promotion updated successfully!');
      return true;
    } catch (error) {
      console.error('Error updating promotion:', error);
      toast.error('Failed to update promotion');
      return false;
    }
  };

  const deletePromotion = (promotionId) => {
    try {
      const updatedPromotions = promotions.filter(promotion => promotion.id !== promotionId);
      setPromotions(updatedPromotions);
      localStorage.setItem('supplierPromotions', JSON.stringify(updatedPromotions));

      toast.success('Promotion deleted successfully!');
      return true;
    } catch (error) {
      console.error('Error deleting promotion:', error);
      toast.error('Failed to delete promotion');
      return false;
    }
  };

  // Payment operations
  const processPayment = (paymentData) => {
    try {
      const newPayment = {
        ...paymentData,
        id: Date.now().toString(),
        date: new Date().toISOString(),
        status: 'completed'
      };

      const updatedPayments = [...payments, newPayment];
      setPayments(updatedPayments);
      localStorage.setItem('supplierPayments', JSON.stringify(updatedPayments));

      toast.success('Payment processed successfully!');
      return newPayment;
    } catch (error) {
      console.error('Error processing payment:', error);
      toast.error('Failed to process payment');
      return null;
    }
  };

  // Analytics calculations
  const calculateAnalytics = () => {
    try {
      const totalRevenue = supplierOrders.reduce((sum, order) => sum + order.amount, 0);
      const totalCommission = supplierOrders.reduce((sum, order) => sum + order.commission, 0);
      const totalOrders = supplierOrders.length;
      const pendingOrders = supplierOrders.filter(order => order.status === 'pending').length;
      const completedPayments = payments.filter(payment => payment.status === 'completed').length;

      const newAnalytics = {
        ...analytics,
        totalRevenue,
        totalOrders,
        pendingOrders,
        totalCommission,
        remainingBalance: totalRevenue - totalCommission,
        completedPayments
      };

      setAnalytics(newAnalytics);
      localStorage.setItem('supplierAnalytics', JSON.stringify(newAnalytics));

      return newAnalytics;
    } catch (error) {
      console.error('Error calculating analytics:', error);
      return null;
    }
  };

  const value = {
    // Products
    supplierProducts,
    productsLoading,
    addProduct,
    updateProduct,
    deleteProduct,

    // Orders
    supplierOrders,
    ordersLoading,
    updateOrderStatus,

    // Promotions
    promotions,
    promotionsLoading,
    addPromotion,
    updatePromotion,
    deletePromotion,

    // Payments
    payments,
    paymentsLoading,
    processPayment,

    // Analytics
    analytics,
    analyticsLoading,
    calculateAnalytics,

    // General
    loadSupplierData
  };

  return <SupplierContext.Provider value={value}>{children}</SupplierContext.Provider>;
};

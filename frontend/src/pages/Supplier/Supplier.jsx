import React, { useState, useEffect, useMemo } from 'react';
import { TrendingUp, Package, ShoppingCart, DollarSign, AlertTriangle, Bell, FileText, Users, Star, Loader2, AlertCircle, Eye, Plus, BarChart3, MessageSquare, Truck, CreditCard, Target, Zap, Calendar, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';
import { Button } from '@/ui/Button';
import { Badge } from '@/ui/badge';
import { Progress } from '@/ui/progress';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/ui/Chart';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

import { useNavigate } from 'react-router-dom';
import { formatPrice } from '@/utils/helpers';
import { useSupplier } from '@/contexts/SupplierContext';

const Supplier = () => {
  const navigate = useNavigate();
  const { supplierOrders: orders, supplierProducts: products, ordersLoading, productsLoading } = useSupplier();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Calculate real data from context
  const stats = useMemo(() => {
    if (!orders.length && !products.length) return null;

    const totalRevenue = orders.reduce((sum, order) => sum + order.amount, 0);
    const totalCommission = orders.reduce((sum, order) => sum + order.commission, 0);
    const remainingBalance = orders.reduce((sum, order) => sum + order.netIncome, 0);
    const totalOrders = orders.length;
    const pendingOrders = orders.filter(o => o.status === 'pending').length;
    const todayOrders = orders.filter(o => {
      const orderDate = new Date(o.date);
      const today = new Date();
      return orderDate.toDateString() === today.toDateString();
    }).length;

    return {
      totalProducts: products.length,
      productsInDraft: products.filter(p => p.status === 'draft').length,
      ordersToday: todayOrders,
      totalOrders,
      totalRevenue,
      pendingPayouts: remainingBalance,
      averageRating: 4.6, // This would come from reviews
      lowStockProducts: products.filter(p => p.stock <= 10).length,
      pendingOrders,
      totalCommission,
      remainingBalance
    };
  }, [orders, products]);

  const monthlySalesData = useMemo(() => {
    const monthlyData = {};
    orders.forEach(order => {
      const date = new Date(order.date);
      const monthKey = date.toLocaleString('default', { month: 'short' });
      if (!monthlyData[monthKey]) {
        monthlyData[monthKey] = { sales: 0, orders: 0 };
      }
      monthlyData[monthKey].sales += order.amount;
      monthlyData[monthKey].orders += 1;
    });

    return Object.entries(monthlyData).map(([month, data]) => ({
      month,
      sales: data.sales,
      orders: data.orders
    }));
  }, [orders]);

  const categoryStats = useMemo(() => {
    const categoryData = {};
    orders.forEach(order => {
      const category = order.category || 'Other';
      if (!categoryData[category]) {
        categoryData[category] = { orders: 0, revenue: 0 };
      }
      categoryData[category].orders += 1;
      categoryData[category].revenue += order.amount;
    });

    const totalRevenue = Object.values(categoryData).reduce((sum, cat) => sum + cat.revenue, 0);
    return Object.entries(categoryData).map(([category, data]) => ({
      category,
      orders: data.orders,
      percentage: totalRevenue > 0 ? Math.round((data.revenue / totalRevenue) * 100) : 0
    })).slice(0, 4); // Top 4 categories
  }, [orders]);

  const topSellingProducts = useMemo(() => {
    const productSales = {};
    orders.forEach(order => {
      order.items.forEach(item => {
        if (!productSales[item.name]) {
          productSales[item.name] = { sales: 0, revenue: 0 };
        }
        productSales[item.name].sales += item.quantity;
        productSales[item.name].revenue += item.price * item.quantity;
      });
    });

    return Object.entries(productSales)
      .map(([name, data]) => ({ name, ...data }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 4);
  }, [orders]);

  const recentOrders = useMemo(() => {
    return orders
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 4)
      .map(order => ({
        id: order.id,
        customer: order.customerName,
        product: order.items.map(item => item.name).join(', '),
        amount: order.amount,
        status: order.status
      }));
  }, [orders]);

  const lowStockProducts = useMemo(() => {
    return products
      .filter(p => p.stock <= 10)
      .slice(0, 3)
      .map(p => ({
        id: p.id,
        name: p.name,
        stock: p.stock,
        minStock: 10
      }));
  }, [products]);

  const notifications = useMemo(() => {
    const notifs = [];
    const recentOrders = orders.filter(o => {
      const orderDate = new Date(o.date);
      const now = new Date();
      const diffTime = Math.abs(now - orderDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays <= 7;
    });

    recentOrders.slice(0, 3).forEach(order => {
      notifs.push({
        id: `order-${order.id}`,
        type: 'order',
        message: `New order received from ${order.customerName}`,
        time: `${Math.floor((new Date() - new Date(order.date)) / (1000 * 60 * 60))} hours ago`
      });
    });

    return notifs;
  }, [orders]);

  // Loading state
  useEffect(() => {
    if (!ordersLoading && !productsLoading) {
      setIsLoading(false);
    }
  }, [ordersLoading, productsLoading]);

  // Memoized calculations for performance
  const memoizedStats = useMemo(() => {
    if (!stats) return null;
    return {
      ...stats,
      totalRevenueFormatted: formatPrice(stats.totalRevenue),
      pendingPayoutsFormatted: formatPrice(stats.pendingPayouts)
    };
  }, [stats]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'shipped': return 'bg-purple-100 text-purple-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const chartConfig = {
    sales: {
      label: "Sales",
      color: "hsl(var(--chart-1))",
    },
    orders: {
      label: "Orders",
      color: "hsl(var(--chart-2))",
    },
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600">Loading your dashboard...</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-8 bg-gray-200 rounded w-1/2"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="flex justify-center items-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
          <span className="ml-2 text-gray-600">Loading dashboard data...</span>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600">Something went wrong</p>
          </div>
        </div>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-center py-12">
              <AlertCircle className="w-12 h-12 text-red-500 mr-4" />
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Failed to load dashboard</h3>
                <p className="text-gray-600 mb-4">{error}</p>
                <Button onClick={() => window.location.reload()}>
                  Try Again
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6" role="main" aria-label="Daraz Seller Dashboard">
        {/* Header - Daraz Style */}
        <header className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-6 rounded-lg">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">Seller Center</h1>
              <p className="text-orange-100">Manage your store, track sales, and grow your business</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-orange-100">Store Rating</p>
                <div className="flex items-center">
                  <Star className="w-4 h-4 fill-current text-yellow-300" />
                  <span className="font-bold ml-1">{stats.averageRating}</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
            </div>
          </div>
        </header>

        {/* Quick Actions - Daraz Style */}
        <section className="grid grid-cols-2 md:grid-cols-6 gap-4">
          <Button
            onClick={() => navigate('/supplier/products')}
            className="h-20 bg-blue-50 hover:bg-blue-100 border-2 border-blue-200 text-blue-700 flex flex-col items-center justify-center space-y-2"
          >
            <Plus className="w-6 h-6" />
            <span className="text-sm font-medium">Add Product</span>
          </Button>
          <Button
            onClick={() => navigate('/supplier/orders')}
            variant="outline"
            className="h-20 border-2 border-green-200 text-green-700 hover:bg-green-50 flex flex-col items-center justify-center space-y-2"
          >
            <Truck className="w-6 h-6" />
            <span className="text-sm font-medium">Manage Orders</span>
          </Button>
          <Button
            onClick={() => navigate('/supplier/analytics')}
            variant="outline"
            className="h-20 border-2 border-purple-200 text-purple-700 hover:bg-purple-50 flex flex-col items-center justify-center space-y-2"
          >
            <BarChart3 className="w-6 h-6" />
            <span className="text-sm font-medium">Analytics</span>
          </Button>
          <Button
            onClick={() => navigate('/supplier/messages')}
            variant="outline"
            className="h-20 border-2 border-orange-200 text-orange-700 hover:bg-orange-50 flex flex-col items-center justify-center space-y-2"
          >
            <MessageSquare className="w-6 h-6" />
            <span className="text-sm font-medium">Messages</span>
          </Button>
          <Button
            onClick={() => navigate('/supplier/promotions')}
            variant="outline"
            className="h-20 border-2 border-pink-200 text-pink-700 hover:bg-pink-50 flex flex-col items-center justify-center space-y-2"
          >
            <Target className="w-6 h-6" />
            <span className="text-sm font-medium">Promotions</span>
          </Button>
          <Button
            onClick={() => navigate('/supplier/payments')}
            variant="outline"
            className="h-20 border-2 border-indigo-200 text-indigo-700 hover:bg-indigo-50 flex flex-col items-center justify-center space-y-2"
          >
            <CreditCard className="w-6 h-6" />
            <span className="text-sm font-medium">Payments</span>
          </Button>
        </section>

        {/* Key Performance Metrics - Daraz Style */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" aria-label="Key performance metrics">
          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Today's Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-green-500" aria-hidden="true" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600" aria-label={`Today's revenue: ${memoizedStats?.totalRevenueFormatted}`}>
                {memoizedStats?.totalRevenueFormatted}
              </div>
              <div className="flex items-center text-xs text-green-600">
                <ArrowUpRight className="w-3 h-3 mr-1" />
                <span>+12.5% from yesterday</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Orders Today</CardTitle>
              <ShoppingCart className="h-4 w-4 text-blue-500" aria-hidden="true" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600" aria-label={`Orders today: ${stats.ordersToday}`}>
                {stats.ordersToday}
              </div>
              <div className="flex items-center text-xs text-blue-600">
                <ArrowUpRight className="w-3 h-3 mr-1" />
                <span>+8.2% from yesterday</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-orange-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Pending Orders</CardTitle>
              <Target className="h-4 w-4 text-orange-500" aria-hidden="true" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600" aria-label={`Pending orders: ${stats.pendingOrders}`}>
                {stats.pendingOrders}
              </div>
              <p className="text-xs text-gray-500">
                Awaiting fulfillment
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-indigo-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Commission</CardTitle>
              <TrendingUp className="h-4 w-4 text-indigo-500" aria-hidden="true" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-indigo-600" aria-label={`Total commission: ${formatPrice(stats.totalRevenue * 0.12)}`}>
                {formatPrice(stats.totalRevenue * 0.12)}
              </div>
              <p className="text-xs text-gray-500">
                12% commission earned
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Available Balance</CardTitle>
              <CreditCard className="h-4 w-4 text-purple-500" aria-hidden="true" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600" aria-label={`Available balance: ${memoizedStats?.pendingPayoutsFormatted}`}>
                {memoizedStats?.pendingPayoutsFormatted}
              </div>
              <p className="text-xs text-gray-500">
                Ready for withdrawal
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Sales Performance Chart - Daraz Style */}
        <Card className="border-2 border-orange-200">
          <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50">
            <CardTitle className="flex items-center text-orange-800">
              <TrendingUp className="w-5 h-5 mr-2" />
              Sales Performance Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <ChartContainer config={chartConfig}>
              <LineChart data={monthlySalesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f97316" opacity={0.3} />
                <XAxis dataKey="month" stroke="#ea580c" />
                <YAxis stroke="#ea580c" />
                <ChartTooltip
                  content={<ChartTooltipContent />}
                  contentStyle={{
                    backgroundColor: '#fff7ed',
                    border: '1px solid #fed7aa',
                    borderRadius: '8px'
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="sales"
                  stroke="#ea580c"
                  strokeWidth={3}
                  dot={{ fill: '#ea580c', strokeWidth: 2, r: 6 }}
                  activeDot={{ r: 8, fill: '#dc2626' }}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Performance Insights Grid - Daraz Style */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Best Selling Products - Daraz Style */}
          <Card className="lg:col-span-2 border-2 border-green-200">
            <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50">
              <CardTitle className="flex items-center text-green-800">
                <Zap className="w-5 h-5 mr-2" />
                Best Selling Products
                <Badge className="ml-auto bg-green-100 text-green-800">Top Performers</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {topSellingProducts.map((product, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{product.name}</p>
                        <p className="text-sm text-green-700 font-medium">{product.sales} units sold</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-600 text-lg">{formatPrice(product.revenue)}</p>
                      <p className="text-xs text-gray-600">Revenue</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Category Performance - Daraz Style */}
          <Card className="border-2 border-blue-200">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
              <CardTitle className="flex items-center text-blue-800">
                <BarChart3 className="w-5 h-5 mr-2" />
                Category Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {categoryStats.map((category, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <p className="text-sm font-semibold text-gray-900">{category.category}</p>
                      <div className="text-right">
                        <span className="text-sm font-bold text-blue-600">{category.orders}</span>
                        <span className="text-xs text-gray-500 ml-1">orders</span>
                      </div>
                    </div>
                    <div className="relative">
                      <Progress value={category.percentage} className="h-3 bg-blue-100" />
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full opacity-80"></div>
                    </div>
                    <p className="text-xs text-blue-600 font-medium">{category.percentage}% of total sales</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Activity Feed & Alerts - Daraz Style */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Order Management Hub - Daraz Style */}
          <Card className="border-2 border-green-200">
            <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50">
              <CardTitle className="flex items-center justify-between text-green-800">
                <div className="flex items-center">
                  <Truck className="w-5 h-5 mr-2" />
                  Order Management Hub
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate('/supplier/orders')}
                  className="border-green-300 text-green-700 hover:bg-green-100"
                >
                  View All Orders
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${
                        order.status === 'pending' ? 'bg-yellow-400' :
                        order.status === 'confirmed' ? 'bg-blue-400' :
                        order.status === 'shipped' ? 'bg-purple-400' : 'bg-green-400'
                      }`} />
                      <div>
                        <p className="font-semibold text-gray-900">{order.customer}</p>
                        <p className="text-sm text-green-700">{order.product}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-600">{formatPrice(order.amount)}</p>
                      <Badge className={`${getStatusColor(order.status)} text-xs`}>
                        {order.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Activity Center - Daraz Style */}
          <Card className="border-2 border-blue-200">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
              <CardTitle className="flex items-center text-blue-800">
                <Bell className="w-5 h-5 mr-2" />
                Activity Center
                <Badge className="ml-auto bg-blue-100 text-blue-800">{notifications.length} new</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {notifications.map((notification) => (
                  <div key={notification.id} className="flex items-start space-x-3 p-3 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors">
                    <div className={`w-3 h-3 rounded-full mt-2 ${
                      notification.type === 'order' ? 'bg-green-500' :
                      notification.type === 'approval' ? 'bg-blue-500' : 'bg-purple-500'
                    }`} />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900">{notification.message}</p>
                      <p className="text-xs text-blue-600 font-medium">{notification.time}</p>
                    </div>
                  </div>
                ))}
                <Button
                  variant="outline"
                  className="w-full border-blue-300 text-blue-700 hover:bg-blue-100"
                  onClick={() => navigate('/supplier/notifications')}
                >
                  View All Activities
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Inventory Alert Center - Daraz Style */}
        <Card className="border-2 border-red-200">
          <CardHeader className="bg-gradient-to-r from-red-50 to-orange-50">
            <CardTitle className="flex items-center justify-between text-red-800">
              <div className="flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2" />
                Inventory Alert Center
                <Badge className="ml-2 bg-red-100 text-red-800">{stats.lowStockProducts} alerts</Badge>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate('/supplier/products')}
                className="border-red-300 text-red-700 hover:bg-red-100"
              >
                Manage Stock
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {lowStockProducts.map((product) => (
                <div key={product.id} className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <p className="text-sm font-semibold text-gray-900 truncate flex-1">
                      {product.name}
                    </p>
                    <span className="text-sm font-bold text-red-600 ml-2">
                      {product.stock} left
                    </span>
                  </div>
                  <div className="space-y-2">
                    <Progress
                      value={(product.stock / product.minStock) * 100}
                      className="h-2 bg-red-100"
                    />
                    <div className="flex justify-between text-xs">
                      <span className="text-red-600">Low stock</span>
                      <span className="text-gray-500">Min: {product.minStock}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Zap className="w-5 h-5 text-orange-600 mr-2" />
                  <div>
                    <p className="text-sm font-semibold text-orange-800">Restock Recommendations</p>
                    <p className="text-xs text-orange-600">Optimize your inventory for better sales</p>
                  </div>
                </div>
                <Button
                  size="sm"
                  className="bg-orange-500 hover:bg-orange-600 text-white"
                  onClick={() => navigate('/supplier/products')}
                >
                  Restock Now
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
  );
};

export default Supplier;

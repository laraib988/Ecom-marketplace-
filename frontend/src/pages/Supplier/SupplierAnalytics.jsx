import React, { useState, useEffect } from 'react';
import { TrendingUp, DollarSign, ShoppingCart, Users, Star, Download, Target, Activity, AlertTriangle, Package } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';
import { Button } from '@/ui/Button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/ui/select';
import { Progress } from '@/ui/progress';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/ui/Chart';
import { ComposedChart, LineChart, AreaChart, Bar, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell, Area } from 'recharts';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/ui/tabs';
import SupplierLayout from '@/components/SupplierLayout';
import { formatPrice } from '@/utils/helpers';
import { useSupplier } from '@/contexts/SupplierContext';

const SupplierAnalytics = () => {
  const { orders, products } = useSupplier();
  const [timeRange, setTimeRange] = useState('30d');
  const [activeTab, setActiveTab] = useState('overview');

  // Calculate analytics from real data
  const totalRevenue = orders.reduce((sum, order) => sum + order.amount, 0);
  const totalCommission = orders.reduce((sum, order) => sum + order.commission, 0);
  const remainingBalance = orders.reduce((sum, order) => sum + order.netIncome, 0);
  const totalOrders = orders.length;
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

  // Calculate per-customer analytics
  const customerAnalytics = orders.reduce((acc, order) => {
    const customerName = order.customer;
    if (!acc[customerName]) {
      acc[customerName] = {
        name: customerName,
        totalSpending: 0,
        totalProfit: 0,
        orderCount: 0
      };
    }
    acc[customerName].totalSpending += order.amount;
    acc[customerName].totalProfit += order.netIncome;
    acc[customerName].orderCount += 1;
    return acc;
  }, {});

  const topCustomers = Object.values(customerAnalytics)
    .sort((a, b) => b.totalSpending - a.totalSpending)
    .slice(0, 10); // Top 10 customers

  const totalCustomers = Object.keys(customerAnalytics).length;

  const analytics = {
    totalRevenue,
    revenueGrowth: 12.5, // This would be calculated from historical data
    totalOrders,
    ordersGrowth: 8.2, // This would be calculated from historical data
    totalCustomers, // Calculated from unique customers in orders
    customersGrowth: 15.3, // This would be calculated from historical data
    averageOrderValue,
    conversionRate: 3.2, // This would be calculated from traffic vs orders
    returnRate: 2.1, // This would be calculated from returned orders
    topProductsCount: products.filter(p => p.status === 'active').length,
    lowStockProducts: products.filter(p => p.stock <= 10).length,
    pendingOrders,
    totalCommission,
    commissionGrowth: 10.8, // This would be calculated from historical data
    remainingBalance,
    commissionRate: 12 // 12% commission rate
  };

  const revenueData = [
    { month: 'Jan', revenue: 12000, orders: 95, customers: 45 },
    { month: 'Feb', revenue: 15000, orders: 110, customers: 52 },
    { month: 'Mar', revenue: 18000, orders: 125, customers: 58 },
    { month: 'Apr', revenue: 22000, orders: 140, customers: 62 },
    { month: 'May', revenue: 25000, orders: 160, customers: 68 },
    { month: 'Jun', revenue: 28000, orders: 180, customers: 75 },
  ];

  const categoryData = [
    { category: 'Electronics', revenue: 18500, orders: 85, percentage: 40.5 },
    { category: 'Fashion', revenue: 12800, orders: 92, percentage: 28.1 },
    { category: 'Home', revenue: 8900, orders: 78, percentage: 19.5 },
    { category: 'Beauty', revenue: 5480, orders: 87, percentage: 12.0 },
  ];

  const topProducts = [
    { name: 'iPhone 15 Pro Max', revenue: 29750, sales: 25, growth: 15.2 },
    { name: 'Sony WH-1000XM5', revenue: 7182, sales: 18, growth: 8.7 },
    { name: 'Nike Air Max 270', revenue: 2250, sales: 15, growth: -2.1 },
    { name: 'MacBook Pro 16"', revenue: 28788, sales: 12, growth: 22.4 },
    { name: 'Wireless Earbuds', revenue: 1590, sales: 10, growth: 5.8 },
  ];

  const customerData = [
    { segment: 'New Customers', count: 45, percentage: 28.8, color: '#8884d8' },
    { segment: 'Returning', count: 78, percentage: 50.0, color: '#82ca9d' },
    { segment: 'VIP', count: 33, percentage: 21.2, color: '#ffc658' },
  ];

  const ratingsData = [
    { stars: 5, count: 68, percentage: 68 },
    { stars: 4, count: 22, percentage: 22 },
    { stars: 3, count: 8, percentage: 8 },
    { stars: 2, count: 1, percentage: 1 },
    { stars: 1, count: 1, percentage: 1 },
  ];

  const trafficData = [
    { source: 'Direct', visitors: 1250, percentage: 35 },
    { source: 'Search', visitors: 980, percentage: 27 },
    { source: 'Social', visitors: 650, percentage: 18 },
    { source: 'Referral', visitors: 420, percentage: 12 },
    { source: 'Email', visitors: 280, percentage: 8 },
  ];

  const chartConfig = {
    revenue: {
      label: "Revenue",
      color: "hsl(var(--chart-1))",
    },
    orders: {
      label: "Orders",
      color: "hsl(var(--chart-2))",
    },
    customers: {
      label: "Customers",
      color: "hsl(var(--chart-3))",
    },
  };

  const exportData = () => {
    // Mock export functionality
    console.log('Exporting analytics data...');
  };

  return (
    <SupplierLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
            <p className="text-gray-600">Comprehensive insights into your business performance</p>
          </div>
          <div className="flex items-center space-x-4">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-[120px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
                <SelectItem value="1y">Last year</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" onClick={exportData}>
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Key Performance Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatPrice(analytics.totalRevenue)}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+{analytics.revenueGrowth}%</span> from last period
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Commission</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatPrice(analytics.totalCommission)}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+{analytics.commissionGrowth}%</span> from last period
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Remaining Balance</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatPrice(analytics.remainingBalance)}</div>
              <p className="text-xs text-muted-foreground">
                Available for withdrawal
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{analytics.totalOrders}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+{analytics.ordersGrowth}%</span> from last period
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{analytics.conversionRate}%</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+0.8%</span> from last period
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Order Value</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatPrice(analytics.averageOrderValue)}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+5.2%</span> from last period
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="sales">Sales</TabsTrigger>
            <TabsTrigger value="customers">Customers</TabsTrigger>
            <TabsTrigger value="products">Products</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Revenue Trend Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Revenue & Orders Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px]">
                  <ComposedChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar yAxisId="left" dataKey="revenue" fill="var(--color-revenue)" name="Revenue" />
                    <Line yAxisId="right" type="monotone" dataKey="orders" stroke="var(--color-orders)" strokeWidth={2} name="Orders" />
                  </ComposedChart>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Category Performance & Customer Segments */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Revenue by Category</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {categoryData.map((category) => (
                      <div key={category.category} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">{category.category}</span>
                          <span className="text-sm text-gray-600">{formatPrice(category.revenue)}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${category.percentage}%` }}
                          ></div>
                        </div>
                        <div className="flex justify-between text-xs text-gray-500">
                          <span>{category.orders} orders</span>
                          <span>{category.percentage}% of total</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Customer Segments</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={customerData}
                          cx="50%"
                          cy="50%"
                          innerRadius={40}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="count"
                        >
                          {customerData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <ChartTooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-2 mt-4">
                    {customerData.map((segment) => (
                      <div key={segment.segment} className="flex justify-between items-center">
                        <div className="flex items-center space-x-2">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: segment.color }}
                          ></div>
                          <span className="text-sm">{segment.segment}</span>
                        </div>
                        <span className="text-sm font-medium">{segment.count} ({segment.percentage}%)</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="sales" className="space-y-6">
            {/* Sales Performance */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Sales Growth</CardTitle>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={chartConfig} className="h-[250px]">
                    <AreaChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Area type="monotone" dataKey="revenue" stroke="var(--color-revenue)" fill="var(--color-revenue)" fillOpacity={0.3} />
                    </AreaChart>
                  </ChartContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Sales Metrics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Total Revenue</span>
                    <span className="font-semibold">{formatPrice(analytics.totalRevenue)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Average Order Value</span>
                    <span className="font-semibold">{formatPrice(analytics.averageOrderValue)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Conversion Rate</span>
                    <span className="font-semibold">{analytics.conversionRate}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Return Rate</span>
                    <span className="font-semibold text-red-600">{analytics.returnRate}%</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Traffic Sources */}
            <Card>
              <CardHeader>
                <CardTitle>Traffic Sources</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {trafficData.map((source) => (
                    <div key={source.source} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{source.source}</span>
                        <span className="text-sm text-gray-600">{source.visitors} visitors</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-600 h-2 rounded-full"
                          style={{ width: `${source.percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-500">{source.percentage}% of total traffic</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="customers" className="space-y-6">
            {/* Customer Analytics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Customer Growth</CardTitle>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={chartConfig} className="h-[250px]">
                    <LineChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Line type="monotone" dataKey="customers" stroke="var(--color-customers)" strokeWidth={2} />
                    </LineChart>
                  </ChartContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Customer Metrics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Total Customers</span>
                    <span className="font-semibold">{analytics.totalCustomers}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">New Customers</span>
                    <span className="font-semibold text-green-600">+{analytics.customersGrowth}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Repeat Purchase Rate</span>
                    <span className="font-semibold">67.3%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Avg Customer Lifetime Value</span>
                    <span className="font-semibold">{formatPrice(445.20)}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Customer Satisfaction */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Star className="w-5 h-5 mr-2 text-yellow-500" />
                  Customer Satisfaction
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">4.6★</div>
                    <p className="text-sm text-gray-600">Average Rating</p>
                  </div>
                  <div className="space-y-2">
                    {ratingsData.map((rating) => (
                      <div key={rating.stars} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm">{rating.stars} Stars</span>
                          <span className="text-xs text-gray-600">({rating.count})</span>
                        </div>
                        <div className="flex items-center space-x-2 flex-1 ml-4">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-yellow-500 h-2 rounded-full"
                              style={{ width: `${rating.percentage}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium w-12">{rating.percentage}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Top Customers by Spending and Profit */}
            <Card>
              <CardHeader>
                <CardTitle>Top Customers by Spending and Profit</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topCustomers.map((customer, index) => (
                    <div key={customer.name} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <span className="text-lg font-bold text-gray-400">#{index + 1}</span>
                          <div>
                            <p className="font-medium text-gray-900">{customer.name}</p>
                            <p className="text-sm text-gray-600">{customer.orderCount} orders</p>
                          </div>
                        </div>
                      </div>
                      <div className="text-right space-y-1">
                        <p className="font-semibold text-blue-600">{formatPrice(customer.totalSpending)}</p>
                        <p className="text-sm text-green-600">{formatPrice(customer.totalProfit)} profit</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products" className="space-y-6">
            {/* Top Products */}
            <Card>
              <CardHeader>
                <CardTitle>Top Performing Products</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topProducts.map((product, index) => (
                    <div key={product.name} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <span className="text-lg font-bold text-gray-400">#{index + 1}</span>
                          <div>
                            <p className="font-medium text-gray-900">{product.name}</p>
                            <p className="text-sm text-gray-600">{product.sales} sales</p>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{formatPrice(product.revenue)}</p>
                        <p className={`text-sm ${product.growth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {product.growth >= 0 ? '+' : ''}{product.growth}%
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Product Performance Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Active Products</p>
                      <p className="text-2xl font-bold">{analytics.topProductsCount}</p>
                    </div>
                    <Package className="w-8 h-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Low Stock Items</p>
                      <p className="text-2xl font-bold text-yellow-600">{analytics.lowStockProducts}</p>
                    </div>
                    <Activity className="w-8 h-8 text-yellow-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Out of Stock</p>
                      <p className="text-2xl font-bold text-red-600">3</p>
                    </div>
                    <AlertTriangle className="w-8 h-8 text-red-500" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </SupplierLayout>
  );
};

export default SupplierAnalytics;

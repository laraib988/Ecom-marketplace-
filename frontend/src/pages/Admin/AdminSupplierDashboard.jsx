import React, { useState, useEffect } from 'react';
import { TrendingUp, DollarSign, ShoppingCart, Users, Star, Download, Target, Activity, AlertTriangle, Package, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';
import { Button } from '@/ui/Button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/ui/select';
import { Progress } from '@/ui/progress';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/ui/Chart';
import { ComposedChart, LineChart, AreaChart, Bar, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell, Area } from 'recharts';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/ui/dialog';
import { formatPrice } from '@/utils/helpers';
import { useSupplier } from '@/contexts/SupplierContext';

const AdminSupplierDashboard = () => {
  const { orders, products } = useSupplier();
  const [timeRange, setTimeRange] = useState('30d');
  const [activeTab, setActiveTab] = useState('suppliers');
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState(false);

  // Group orders by supplier
  const supplierData = orders.reduce((acc, order) => {
    const supplierId = order.supplierId || 'unknown';
    if (!acc[supplierId]) {
      acc[supplierId] = {
        id: supplierId,
        name: order.supplierName || 'Unknown Supplier',
        totalRevenue: 0,
        totalCommission: 0,
        totalOrders: 0,
        totalProducts: 0,
        earnings: 0,
        commissionRate: 12, // Default commission rate
        status: 'active'
      };
    }
    acc[supplierId].totalRevenue += order.amount;
    acc[supplierId].totalCommission += order.commission;
    acc[supplierId].totalOrders += 1;
    acc[supplierId].earnings += order.netIncome;
    return acc;
  }, {});

  // Add product counts
  products.forEach(product => {
    const supplierId = product.supplierId || 'unknown';
    if (supplierData[supplierId]) {
      supplierData[supplierId].totalProducts += 1;
    }
  });

  const suppliers = Object.values(supplierData);

  // Overall analytics
  const totalSuppliers = suppliers.length;
  const totalRevenue = suppliers.reduce((sum, s) => sum + s.totalRevenue, 0);
  const totalCommission = suppliers.reduce((sum, s) => sum + s.totalCommission, 0);
  const totalOrders = suppliers.reduce((sum, s) => sum + s.totalOrders, 0);
  const totalProducts = suppliers.reduce((sum, s) => sum + s.totalProducts, 0);

  const revenueData = [
    { month: 'Jan', revenue: 45000, orders: 380, suppliers: 25 },
    { month: 'Feb', revenue: 52000, orders: 420, suppliers: 28 },
    { month: 'Mar', revenue: 61000, orders: 480, suppliers: 30 },
    { month: 'Apr', revenue: 58000, orders: 460, suppliers: 32 },
    { month: 'May', revenue: 67000, orders: 520, suppliers: 35 },
    { month: 'Jun', revenue: 72000, orders: 580, suppliers: 38 },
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
    suppliers: {
      label: "Suppliers",
      color: "hsl(var(--chart-3))",
    },
  };

  const exportData = () => {
    console.log('Exporting supplier data...');
  };

  const SupplierAnalyticsDialog = ({ supplier, onClose }) => {
    if (!supplier) return null;

    const supplierOrders = orders.filter(o => o.supplierId === supplier.id);
    const supplierProducts = products.filter(p => p.supplierId === supplier.id);

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h3 className="text-xl font-semibold">{supplier.name}</h3>
            <p className="text-gray-600">Supplier ID: {supplier.id}</p>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between">
                <span>Total Revenue:</span>
                <span className="font-semibold">{formatPrice(supplier.totalRevenue)}</span>
              </div>
              <div className="flex justify-between">
                <span>Total Commission:</span>
                <span className="font-semibold">{formatPrice(supplier.totalCommission)}</span>
              </div>
              <div className="flex justify-between">
                <span>Net Earnings:</span>
                <span className="font-semibold text-green-600">{formatPrice(supplier.earnings)}</span>
              </div>
              <div className="flex justify-between">
                <span>Total Orders:</span>
                <span className="font-semibold">{supplier.totalOrders}</span>
              </div>
              <div className="flex justify-between">
                <span>Total Products:</span>
                <span className="font-semibold">{supplier.totalProducts}</span>
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-medium mb-4">Recent Orders</h4>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {supplierOrders.slice(0, 5).map((order, index) => (
                <div key={index} className="border rounded p-2 text-sm">
                  <div className="flex justify-between">
                    <span>Order #{order.id}</span>
                    <span>{formatPrice(order.amount)}</span>
                  </div>
                  <div className="text-gray-600">{order.customer} - {new Date(order.date).toLocaleDateString()}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Supplier Dashboard</h1>
          <p className="text-gray-600">Comprehensive overview of all suppliers and their performance</p>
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
            <CardTitle className="text-sm font-medium">Total Suppliers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalSuppliers}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+5%</span> from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatPrice(totalRevenue)}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12.5%</span> from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Commission</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatPrice(totalCommission)}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+10.8%</span> from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalOrders}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+8.2%</span> from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProducts}</div>
            <p className="text-xs text-muted-foreground">
              Across all suppliers
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Commission Rate</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12%</div>
            <p className="text-xs text-muted-foreground">
              Platform standard
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="suppliers">Suppliers</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="suppliers" className="space-y-6">
          {/* Suppliers List */}
          <Card>
            <CardHeader>
              <CardTitle>Supplier List ({suppliers.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {suppliers.map((supplier) => (
                  <div key={supplier.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <Users className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg">{supplier.name}</h3>
                            <p className="text-sm text-gray-600">ID: {supplier.id}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <span className="font-medium">Revenue:</span>
                            <p className="text-lg font-bold text-green-600">{formatPrice(supplier.totalRevenue)}</p>
                          </div>
                          <div>
                            <span className="font-medium">Commission:</span>
                            <p className="text-lg font-bold text-blue-600">{formatPrice(supplier.totalCommission)}</p>
                          </div>
                          <div>
                            <span className="font-medium">Orders:</span>
                            <p className="text-lg font-bold">{supplier.totalOrders}</p>
                          </div>
                          <div>
                            <span className="font-medium">Products:</span>
                            <p className="text-lg font-bold">{supplier.totalProducts}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-2 ml-4">
                        <Dialog open={isAnalyticsOpen && selectedSupplier?.id === supplier.id} onOpenChange={(open) => {
                          setIsAnalyticsOpen(open);
                          if (open) setSelectedSupplier(supplier);
                        }}>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4 mr-1" />
                              View Details
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle>Supplier Analytics: {supplier.name}</DialogTitle>
                            </DialogHeader>
                            <SupplierAnalyticsDialog
                              supplier={supplier}
                              onClose={() => setIsAnalyticsOpen(false)}
                            />
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {suppliers.length === 0 && (
                <div className="text-center py-12">
                  <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No suppliers found</h3>
                  <p className="text-gray-600">Suppliers will appear here once they start selling.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          {/* Revenue Trend Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Platform Revenue & Supplier Growth Trend</CardTitle>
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
                  <Line yAxisId="right" type="monotone" dataKey="suppliers" stroke="var(--color-suppliers)" strokeWidth={2} name="Suppliers" />
                </ComposedChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Commission vs Revenue */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Commission Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Total Revenue</span>
                    <span className="font-semibold">{formatPrice(totalRevenue)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Total Commission</span>
                    <span className="font-semibold">{formatPrice(totalCommission)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Commission Rate</span>
                    <span className="font-semibold">12%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Supplier Earnings</span>
                    <span className="font-semibold text-green-600">{formatPrice(totalRevenue - totalCommission)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Supplier Performance Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Avg Revenue per Supplier</span>
                  <span className="font-semibold">{formatPrice(totalRevenue / totalSuppliers)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Avg Orders per Supplier</span>
                  <span className="font-semibold">{(totalOrders / totalSuppliers).toFixed(1)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Avg Products per Supplier</span>
                  <span className="font-semibold">{(totalProducts / totalSuppliers).toFixed(1)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Top Supplier Revenue</span>
                  <span className="font-semibold">{formatPrice(Math.max(...suppliers.map(s => s.totalRevenue)))}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          {/* Top Performing Suppliers */}
          <Card>
            <CardHeader>
              <CardTitle>Top Performing Suppliers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {suppliers
                  .sort((a, b) => b.totalRevenue - a.totalRevenue)
                  .slice(0, 10)
                  .map((supplier, index) => (
                  <div key={supplier.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <span className="text-lg font-bold text-gray-400">#{index + 1}</span>
                      <div>
                        <p className="font-medium text-gray-900">{supplier.name}</p>
                        <p className="text-sm text-gray-600">{supplier.totalOrders} orders</p>
                      </div>
                    </div>
                    <div className="text-right space-y-1">
                      <p className="font-semibold text-green-600">{formatPrice(supplier.totalRevenue)}</p>
                      <p className="text-sm text-blue-600">{formatPrice(supplier.totalCommission)} commission</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Supplier Status Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Active Suppliers</p>
                    <p className="text-2xl font-bold text-green-600">{suppliers.filter(s => s.status === 'active').length}</p>
                  </div>
                  <Activity className="w-8 h-8 text-green-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Pending Approval</p>
                    <p className="text-2xl font-bold text-yellow-600">2</p>
                  </div>
                  <AlertTriangle className="w-8 h-8 text-yellow-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Suspended</p>
                    <p className="text-2xl font-bold text-red-600">0</p>
                  </div>
                  <AlertTriangle className="w-8 h-8 text-red-500" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminSupplierDashboard;

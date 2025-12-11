import React, { useState } from 'react';
import { Eye, Truck, CheckCircle, XCircle, Search, Filter, Package, Clock, MapPin, Phone, Mail, CreditCard, Calendar, User, ShoppingBag, AlertTriangle, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';
import { Button } from '@/ui/Button';
import { Badge } from '@/ui/badge';
import { Input } from '@/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/ui/tabs';
import { Textarea } from '@/ui/textarea';
import { Label } from '@/ui/label';
import SupplierLayout from '@/components/SupplierLayout';
import { formatPrice } from '@/utils/helpers';
import { useSupplier } from '@/contexts/SupplierContext';
import { toast } from 'sonner';

const SupplierOrders = () => {
  const { orders, updateOrderStatus, products } = useSupplier();
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredOrders = statusFilter === 'all' ? orders : orders.filter(order => order.status === statusFilter);

  const handleStatusUpdate = (orderId, newStatus) => {
    updateOrderStatus(orderId, newStatus);
    toast.success(`Order status updated to ${newStatus}`);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'shipped': return 'bg-purple-100 text-purple-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return <Eye className="w-4 h-4" />;
      case 'confirmed': return <CheckCircle className="w-4 h-4" />;
      case 'shipped': return <Truck className="w-4 h-4" />;
      case 'delivered': return <CheckCircle className="w-4 h-4" />;
      case 'cancelled': return <XCircle className="w-4 h-4" />;
      default: return null;
    }
  };

  // Calculate summary stats
  const summaryStats = {
    totalProducts: products.length,
    draftProducts: products.filter(p => p.status === 'draft').length,
    totalOrders: orders.length,
    pendingOrders: orders.filter(o => o.status === 'pending').length,
    totalIncome: orders.reduce((sum, order) => sum + order.amount, 0),
    totalCommission: orders.reduce((sum, order) => sum + order.commission, 0),
    remainingBalance: orders.reduce((sum, order) => sum + order.netIncome, 0)
  };

  return (
    <SupplierLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Orders Management</h1>
            <p className="text-gray-600">Track orders, customer details, and financial performance</p>
          </div>
        </div>

        {/* Summary Stats - Daraz Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Products Added</CardTitle>
              <Package className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{summaryStats.totalProducts}</div>
              <p className="text-xs text-gray-500">
                <span className="text-orange-600">{summaryStats.draftProducts} in draft</span>
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Orders Received</CardTitle>
              <ShoppingBag className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{summaryStats.totalOrders}</div>
              <p className="text-xs text-gray-500">
                <span className="text-yellow-600">{summaryStats.pendingOrders} pending</span>
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Income</CardTitle>
              <CreditCard className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{formatPrice(summaryStats.totalIncome)}</div>
              <p className="text-xs text-gray-500">
                Gross earnings
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-orange-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Commission & Balance</CardTitle>
              <TrendingUp className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-sm text-red-600">Commission: -{formatPrice(summaryStats.totalCommission)}</div>
              <div className="text-lg font-bold text-green-600">Balance: {formatPrice(summaryStats.remainingBalance)}</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex items-center space-x-4">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Orders</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="confirmed">Confirmed</SelectItem>
              <SelectItem value="shipped">Shipped</SelectItem>
              <SelectItem value="delivered">Delivered</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <Card key={order.id}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <p className="font-medium text-gray-900">Order #{order.id}</p>
                        <p className="text-sm text-gray-600">{order.customer}</p>
                        <div className="flex items-center text-xs text-gray-500 mt-1">
                          <Mail className="w-3 h-3 mr-1" />
                          {order.email}
                        </div>
                        <div className="flex items-center text-xs text-gray-500 mt-1">
                          <MapPin className="w-3 h-3 mr-1" />
                          {order.location}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium">{order.product}</p>
                        <p className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded-full inline-block mt-1">{order.category}</p>
                        <p className="text-sm text-gray-600 mt-1">{order.date}</p>
                      </div>
                      <div>
                        <div className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Gross:</span>
                            <span className="font-medium">{formatPrice(order.amount)}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-red-600">Commission:</span>
                            <span className="text-red-600">-{formatPrice(order.commission)}</span>
                          </div>
                          <div className="flex justify-between text-sm font-semibold">
                            <span className="text-green-600">Net Income:</span>
                            <span className="text-green-600">{formatPrice(order.netIncome)}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right md:text-left">
                        <Badge className={`${getStatusColor(order.status)} flex items-center space-x-1 w-fit mb-2`}>
                          {getStatusIcon(order.status)}
                          <span>{order.status}</span>
                        </Badge>
                        <p className="text-xs text-gray-500">Status</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2 mt-4">
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-1" />
                    View Details
                  </Button>
                  <Button variant="outline" size="sm">
                    <MapPin className="w-4 h-4 mr-1" />
                    Track Location
                  </Button>
                  {order.status === 'pending' && (
                    <Button size="sm">
                      Confirm Order
                    </Button>
                  )}
                  {order.status === 'confirmed' && (
                    <Button size="sm">
                      <Truck className="w-4 h-4 mr-1" />
                      Ship Order
                    </Button>
                  )}
                  {order.status === 'shipped' && (
                    <Button variant="outline" size="sm">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Mark Delivered
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredOrders.length === 0 && (
          <div className="text-center py-12">
            <Truck className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No orders found</h3>
            <p className="text-gray-600">Try adjusting your filter or check back later.</p>
          </div>
        )}
      </div>
    </SupplierLayout>
  );
};

export default SupplierOrders;

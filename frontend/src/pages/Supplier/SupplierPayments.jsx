import React, { useState } from 'react';
import { CreditCard, Download, Eye, TrendingUp, TrendingDown, DollarSign, Calendar, Banknote, AlertCircle, CheckCircle, Clock, Wallet, Receipt, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';
import { Button } from '@/ui/Button';
import { Badge } from '@/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/ui/tabs';
import { Progress } from '@/ui/progress';
import SupplierLayout from '@/components/SupplierLayout';
import { formatPrice } from '@/utils/helpers';

const SupplierPayments = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('30days');

  // Mock data - in real app, this would come from API
  const paymentStats = {
    availableBalance: 2450,
    pendingPayouts: 1850,
    totalEarned: 15420,
    monthlyEarnings: 3200,
    payoutHistory: [
      {
        id: '1',
        amount: 1250,
        status: 'completed',
        date: '2024-01-15',
        method: 'Bank Transfer',
        reference: 'PYT-2024-001',
        description: 'Weekly payout for orders #123-145'
      },
      {
        id: '2',
        amount: 890,
        status: 'completed',
        date: '2024-01-08',
        method: 'Bank Transfer',
        reference: 'PYT-2024-002',
        description: 'Weekly payout for orders #98-122'
      },
      {
        id: '3',
        amount: 2100,
        status: 'pending',
        date: '2024-01-22',
        method: 'Bank Transfer',
        reference: 'PYT-2024-003',
        description: 'Weekly payout for orders #146-178'
      },
      {
        id: '4',
        amount: 450,
        status: 'processing',
        date: '2024-01-20',
        method: 'Bank Transfer',
        reference: 'PYT-2024-004',
        description: 'Partial payout for order #179'
      }
    ],
    commissionRate: 12,
    earningsBreakdown: [
      { month: 'Jan', earnings: 3200, commission: 384, netEarnings: 2816, orders: 45 },
      { month: 'Dec', earnings: 2850, commission: 342, netEarnings: 2508, orders: 38 },
      { month: 'Nov', earnings: 4100, commission: 492, netEarnings: 3608, orders: 52 },
      { month: 'Oct', earnings: 2270, commission: 272.4, netEarnings: 1997.6, orders: 31 }
    ]
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-3 h-3" />;
      case 'pending': return <Clock className="w-3 h-3" />;
      case 'processing': return <AlertCircle className="w-3 h-3" />;
      case 'failed': return <AlertCircle className="w-3 h-3" />;
      default: return null;
    }
  };

  return (
    <SupplierLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Payments & Payouts</h1>
            <p className="text-gray-600">Track your earnings, manage payouts, and view financial reports</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
            <Button>
              <Wallet className="w-4 h-4 mr-2" />
              Request Payout
            </Button>
          </div>
        </div>

        {/* Financial Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Available Balance</CardTitle>
              <DollarSign className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{formatPrice(paymentStats.availableBalance)}</div>
              <p className="text-xs text-gray-500 mt-1">Ready for withdrawal</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-yellow-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Pending Payouts</CardTitle>
              <Clock className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{formatPrice(paymentStats.pendingPayouts)}</div>
              <p className="text-xs text-gray-500 mt-1">Processing</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">This Month</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{formatPrice(paymentStats.monthlyEarnings)}</div>
              <div className="flex items-center text-xs text-green-600 mt-1">
                <ArrowUpRight className="w-3 h-3 mr-1" />
                <span>+12.5% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Earned</CardTitle>
              <Banknote className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{formatPrice(paymentStats.totalEarned)}</div>
              <p className="text-xs text-gray-500 mt-1">All time earnings</p>
            </CardContent>
          </Card>
        </div>

        {/* Payment Management Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="payouts">Payout History</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button className="h-20 flex flex-col items-center justify-center space-y-2">
                    <Wallet className="w-6 h-6" />
                    <span>Request Instant Payout</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <CreditCard className="w-6 h-6" />
                    <span>Update Payment Method</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <Receipt className="w-6 h-6" />
                    <span>Download Tax Documents</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Payouts */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Payouts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {paymentStats.payoutHistory.slice(0, 3).map((payout) => (
                    <div key={payout.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          payout.status === 'completed' ? 'bg-green-100' :
                          payout.status === 'pending' ? 'bg-yellow-100' : 'bg-blue-100'
                        }`}>
                          {getStatusIcon(payout.status)}
                        </div>
                        <div>
                          <p className="font-medium">{payout.reference}</p>
                          <p className="text-sm text-gray-600">{payout.description}</p>
                          <p className="text-xs text-gray-500">{new Date(payout.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">{formatPrice(payout.amount)}</p>
                        <Badge className={getStatusColor(payout.status)}>
                          {payout.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 text-center">
                  <Button variant="outline" onClick={() => document.querySelector('[value="payouts"]').click()}>
                    View All Payouts
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payouts" className="space-y-6">
            {/* Filters */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Select period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7days">Last 7 days</SelectItem>
                    <SelectItem value="30days">Last 30 days</SelectItem>
                    <SelectItem value="90days">Last 90 days</SelectItem>
                    <SelectItem value="1year">Last year</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export CSV
              </Button>
            </div>

            {/* Payout History Table */}
            <Card>
              <CardHeader>
                <CardTitle>Payout History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {paymentStats.payoutHistory.map((payout) => (
                    <div key={payout.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-center space-x-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          payout.status === 'completed' ? 'bg-green-100' :
                          payout.status === 'pending' ? 'bg-yellow-100' : 'bg-blue-100'
                        }`}>
                          {getStatusIcon(payout.status)}
                        </div>
                        <div>
                          <p className="font-medium">{payout.reference}</p>
                          <p className="text-sm text-gray-600">{payout.description}</p>
                          <p className="text-xs text-gray-500">{payout.method} • {new Date(payout.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="text-right flex items-center space-x-4">
                        <div>
                          <p className="font-bold text-lg">{formatPrice(payout.amount)}</p>
                          <Badge className={getStatusColor(payout.status)}>
                            {payout.status}
                          </Badge>
                        </div>
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-1" />
                          Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            {/* Earnings Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Earnings & Commission Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {paymentStats.earningsBreakdown.map((month, index) => (
                    <div key={month.month} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium w-12">{month.month}</span>
                        <div className="flex-1 mx-4">
                          <div className="space-y-1">
                            <div className="flex justify-between text-xs text-gray-600">
                              <span>Gross Earnings</span>
                              <span>{formatPrice(month.earnings)}</span>
                            </div>
                            <Progress value={(month.earnings / 5000) * 100} className="h-2" />
                            <div className="flex justify-between text-xs text-gray-600">
                              <span>Commission ({paymentStats.commissionRate}%)</span>
                              <span className="text-red-600">-{formatPrice(month.commission)}</span>
                            </div>
                            <Progress value={(month.commission / 500) * 100} className="h-2 bg-red-100" />
                            <div className="flex justify-between text-xs text-gray-600">
                              <span>Net Earnings</span>
                              <span className="text-green-600">{formatPrice(month.netEarnings)}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-green-600">{formatPrice(month.netEarnings)}</p>
                          <p className="text-xs text-gray-500">{month.orders} orders</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Payment Insights */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Payment Methods</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Bank Transfer</span>
                      <span className="font-medium">85%</span>
                    </div>
                    <Progress value={85} className="h-2" />
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Digital Wallet</span>
                      <span className="font-medium">12%</span>
                    </div>
                    <Progress value={12} className="h-2" />
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Others</span>
                      <span className="font-medium">3%</span>
                    </div>
                    <Progress value={3} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Payout Schedule</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Weekly Payouts</p>
                        <p className="text-sm text-gray-600">Every Friday</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Active</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Instant Payouts</p>
                        <p className="text-sm text-gray-600">Available 24/7</p>
                      </div>
                      <Badge className="bg-blue-100 text-blue-800">Available</Badge>
                    </div>
                    <div className="pt-2 border-t">
                      <p className="text-sm text-gray-600">Next payout: Friday, Jan 26</p>
                    </div>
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

export default SupplierPayments;

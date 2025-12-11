import React, { useState } from 'react';
import { Plus, Edit, Trash2, Target, Percent, Calendar, Eye, TrendingUp, Users, ShoppingBag, Clock, CheckCircle, XCircle, Gift, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';
import { Button } from '@/ui/Button';
import { Badge } from '@/ui/badge';
import { Input } from '@/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/ui/tabs';
import { Label } from '@/ui/label';
import { Textarea } from '@/ui/textarea';
import { Progress } from '@/ui/progress';
import SupplierLayout from '@/components/SupplierLayout';
import { formatPrice } from '@/utils/helpers';

const SupplierPromotions = () => {
  const [activeTab, setActiveTab] = useState('active');
  const [isCreatePromotionOpen, setIsCreatePromotionOpen] = useState(false);

  // Mock data - in real app, this would come from API
  const promotions = [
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
    },
    {
      id: '4',
      name: 'Clearance Sale',
      type: 'percentage',
      value: 50,
      status: 'expired',
      startDate: '2023-12-15',
      endDate: '2023-12-31',
      products: ['Old Stock Items'],
      usageCount: 67,
      maxUsage: 100,
      revenue: 8900,
      description: '50% off on clearance items'
    }
  ];

  const filteredPromotions = promotions.filter(promo => {
    if (activeTab === 'active') return promo.status === 'active';
    if (activeTab === 'scheduled') return promo.status === 'scheduled';
    if (activeTab === 'expired') return promo.status === 'expired';
    return true;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'expired': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return <CheckCircle className="w-3 h-3" />;
      case 'scheduled': return <Clock className="w-3 h-3" />;
      case 'expired': return <XCircle className="w-3 h-3" />;
      default: return null;
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'percentage': return <Percent className="w-4 h-4" />;
      case 'fixed': return <Target className="w-4 h-4" />;
      case 'bundle': return <Gift className="w-4 h-4" />;
      default: return <Target className="w-4 h-4" />;
    }
  };

  const PromotionForm = ({ promotion, onClose }) => {
    const [formData, setFormData] = useState(promotion || {
      name: '',
      type: 'percentage',
      value: '',
      startDate: '',
      endDate: '',
      maxUsage: '',
      description: '',
      products: []
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      console.log('Promotion data:', formData);
      onClose();
    };

    return (
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="name">Promotion Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
          </div>
          <div>
            <Label htmlFor="type">Discount Type</Label>
            <Select value={formData.type} onValueChange={(value) => setFormData({...formData, type: value})}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="percentage">Percentage Discount</SelectItem>
                <SelectItem value="fixed">Fixed Amount</SelectItem>
                <SelectItem value="bundle">Bundle Deal</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <Label htmlFor="value">
              {formData.type === 'percentage' ? 'Discount %' : 'Discount Amount'}
            </Label>
            <Input
              id="value"
              type="number"
              value={formData.value}
              onChange={(e) => setFormData({...formData, value: e.target.value})}
              required
            />
          </div>
          <div>
            <Label htmlFor="startDate">Start Date</Label>
            <Input
              id="startDate"
              type="date"
              value={formData.startDate}
              onChange={(e) => setFormData({...formData, startDate: e.target.value})}
              required
            />
          </div>
          <div>
            <Label htmlFor="endDate">End Date</Label>
            <Input
              id="endDate"
              type="date"
              value={formData.endDate}
              onChange={(e) => setFormData({...formData, endDate: e.target.value})}
              required
            />
          </div>
        </div>

        <div>
          <Label htmlFor="maxUsage">Maximum Usage</Label>
          <Input
            id="maxUsage"
            type="number"
            value={formData.maxUsage}
            onChange={(e) => setFormData({...formData, maxUsage: e.target.value})}
            placeholder="Leave empty for unlimited"
          />
        </div>

        <div>
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            rows={3}
          />
        </div>

        <div className="flex justify-end space-x-2 pt-4">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">
            {promotion ? 'Update Promotion' : 'Create Promotion'}
          </Button>
        </div>
      </form>
    );
  };

  return (
    <SupplierLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Promotions & Discounts</h1>
            <p className="text-gray-600">Create and manage promotional campaigns to boost sales</p>
          </div>
          <Dialog open={isCreatePromotionOpen} onOpenChange={setIsCreatePromotionOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Create Promotion
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Promotion</DialogTitle>
              </DialogHeader>
              <PromotionForm onClose={() => setIsCreatePromotionOpen(false)} />
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Active Promotions</p>
                  <p className="text-2xl font-bold">{promotions.filter(p => p.status === 'active').length}</p>
                </div>
                <Target className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Revenue</p>
                  <p className="text-2xl font-bold">{formatPrice(promotions.reduce((sum, p) => sum + p.revenue, 0))}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Coupons Used</p>
                  <p className="text-2xl font-bold">{promotions.reduce((sum, p) => sum + p.usageCount, 0)}</p>
                </div>
                <Users className="w-8 h-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Avg. Order Value</p>
                  <p className="text-2xl font-bold">{formatPrice(127)}</p>
                </div>
                <ShoppingBag className="w-8 h-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Promotions Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="active">Active ({promotions.filter(p => p.status === 'active').length})</TabsTrigger>
            <TabsTrigger value="scheduled">Scheduled ({promotions.filter(p => p.status === 'scheduled').length})</TabsTrigger>
            <TabsTrigger value="expired">Expired ({promotions.filter(p => p.status === 'expired').length})</TabsTrigger>
            <TabsTrigger value="all">All ({promotions.length})</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="space-y-4">
            {filteredPromotions.map((promotion) => (
              <Card key={promotion.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-lg">{promotion.name}</h3>
                        <Badge className={`${getStatusColor(promotion.status)} flex items-center gap-1`}>
                          {getStatusIcon(promotion.status)}
                          {promotion.status}
                        </Badge>
                        <div className="flex items-center gap-1 text-blue-600">
                          {getTypeIcon(promotion.type)}
                          <span className="text-sm font-medium">
                            {promotion.type === 'percentage' ? `${promotion.value}% off` :
                             promotion.type === 'fixed' ? `${formatPrice(promotion.value)} off` :
                             `${promotion.value}% bundle discount`}
                          </span>
                        </div>
                      </div>

                      <p className="text-gray-600 mb-3">{promotion.description}</p>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-3">
                        <div>
                          <span className="font-medium">Duration:</span>
                          <p>{new Date(promotion.startDate).toLocaleDateString()} - {new Date(promotion.endDate).toLocaleDateString()}</p>
                        </div>
                        <div>
                          <span className="font-medium">Usage:</span>
                          <p>{promotion.usageCount} / {promotion.maxUsage || '∞'}</p>
                        </div>
                        <div>
                          <span className="font-medium">Revenue:</span>
                          <p className="font-semibold text-green-600">{formatPrice(promotion.revenue)}</p>
                        </div>
                        <div>
                          <span className="font-medium">Products:</span>
                          <p>{promotion.products.length} items</p>
                        </div>
                      </div>

                      {promotion.maxUsage && (
                        <div className="mb-3">
                          <div className="flex justify-between text-sm mb-1">
                            <span>Usage Progress</span>
                            <span>{Math.round((promotion.usageCount / promotion.maxUsage) * 100)}%</span>
                          </div>
                          <Progress value={(promotion.usageCount / promotion.maxUsage) * 100} className="h-2" />
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2 ml-4">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                      <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                        <Trash2 className="w-4 h-4 mr-1" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {filteredPromotions.length === 0 && (
              <div className="text-center py-12">
                <Target className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No promotions found</h3>
                <p className="text-gray-600 mb-4">Create your first promotion to boost sales.</p>
                <Button onClick={() => setIsCreatePromotionOpen(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Promotion
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </SupplierLayout>
  );
};

export default SupplierPromotions;

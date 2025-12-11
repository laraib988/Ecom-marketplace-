import React, { useState } from 'react';
import { CheckCircle, XCircle, Clock, Eye, Package, Search, Filter, X, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';
import { Button } from '@/ui/Button';
import { Badge } from '@/ui/badge';
import { Input } from '@/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/ui/dialog';
import { Label } from '@/ui/label';
import { Textarea } from '@/ui/textarea';
import { formatPrice } from '@/utils/helpers';

const AdminProductApprovals = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isReviewOpen, setIsReviewOpen] = useState(false);

  // Mock data - in real app, this would come from API
  const pendingProducts = [
    {
      id: '6',
      name: 'Gaming Laptop RTX 4070',
      price: 1899,
      originalPrice: 1999,
      stock: 10,
      category: 'Electronics',
      status: 'pending_approval',
      supplierName: 'TechHub Suppliers',
      supplierId: 'sup1',
      submittedAt: '2024-01-26T10:30:00Z',
      approvalDeadline: '2024-01-27T10:30:00Z',
      images: ['/api/placeholder/300/300'],
      description: 'High-performance gaming laptop with RTX 4070 graphics',
      sku: 'GL-RTX4070-16GB',
      weight: '2.5kg',
      dimensions: '360 x 280 x 25 mm',
      tags: ['gaming', 'laptop', 'rtx4070', 'nvidia'],
      rejectionReason: ''
    },
    {
      id: '7',
      name: 'Designer Handbag',
      price: 299,
      originalPrice: 349,
      stock: 25,
      category: 'Fashion',
      status: 'pending_approval',
      supplierName: 'Fashion Forward',
      supplierId: 'sup2',
      submittedAt: '2024-01-26T14:15:00Z',
      approvalDeadline: '2024-01-27T14:15:00Z',
      images: ['/api/placeholder/300/300'],
      description: 'Premium leather designer handbag with gold accents',
      sku: 'DHB-GLD-001',
      weight: '1.2kg',
      dimensions: '300 x 150 x 200 mm',
      tags: ['handbag', 'designer', 'leather', 'fashion'],
      rejectionReason: ''
    },
    {
      id: '8',
      name: 'Smart Home Security Camera',
      price: 89,
      originalPrice: 109,
      stock: 50,
      category: 'Electronics',
      status: 'pending_approval',
      supplierName: 'SmartTech Solutions',
      supplierId: 'sup3',
      submittedAt: '2024-01-26T16:45:00Z',
      approvalDeadline: '2024-01-27T16:45:00Z',
      images: ['/api/placeholder/300/300'],
      description: '4K wireless security camera with night vision and motion detection',
      sku: 'SHSC-4K-WIFI',
      weight: '350g',
      dimensions: '120 x 80 x 60 mm',
      tags: ['security', 'camera', 'smart home', '4k'],
      rejectionReason: ''
    }
  ];

  const categories = ['Electronics', 'Fashion', 'Home', 'Beauty', 'Sports'];

  const filteredProducts = pendingProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.supplierName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const getTimeRemaining = (deadline) => {
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const diff = deadlineDate - now;

    if (diff <= 0) return 'Expired';

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const handleApprove = (productId) => {
    console.log('Approving product:', productId);
    // In real app, this would call API to approve product
  };

  const handleReject = (productId, reason) => {
    console.log('Rejecting product:', productId, 'Reason:', reason);
    // In real app, this would call API to reject product
  };

  const ProductReviewDialog = ({ product, onClose }) => {
    const [rejectionReason, setRejectionReason] = useState('');

    const handleApprove = () => {
      handleApprove(product.id);
      onClose();
    };

    const handleReject = () => {
      if (!rejectionReason.trim()) {
        alert('Please provide a reason for rejection');
        return;
      }
      handleReject(product.id, rejectionReason);
      onClose();
    };

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-6">
          <div>
            <img
              src={product.images[0] || '/api/placeholder/300/300'}
              alt={product.name}
              className="w-full h-48 object-cover rounded-lg"
            />
          </div>
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-semibold">{product.name}</h3>
              <p className="text-gray-600">{product.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium">SKU:</span> {product.sku}
              </div>
              <div>
                <span className="font-medium">Category:</span> {product.category}
              </div>
              <div>
                <span className="font-medium">Price:</span> {formatPrice(product.price)}
              </div>
              <div>
                <span className="font-medium">Stock:</span> {product.stock}
              </div>
              <div>
                <span className="font-medium">Weight:</span> {product.weight}
              </div>
              <div>
                <span className="font-medium">Supplier:</span> {product.supplierName}
              </div>
            </div>

            <div>
              <span className="font-medium">Dimensions:</span> {product.dimensions}
            </div>

            <div>
              <span className="font-medium">Tags:</span> {product.tags.join(', ')}
            </div>
          </div>
        </div>

        <div className="border-t pt-4">
          <Label htmlFor="rejectionReason">Rejection Reason (if rejecting)</Label>
          <Textarea
            id="rejectionReason"
            value={rejectionReason}
            onChange={(e) => setRejectionReason(e.target.value)}
            placeholder="Please provide a reason for rejection..."
            rows={3}
          />
        </div>

        <div className="flex justify-end space-x-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={handleReject}>
            <XCircle className="w-4 h-4 mr-2" />
            Reject
          </Button>
          <Button onClick={handleApprove}>
            <CheckCircle className="w-4 h-4 mr-2" />
            Approve
          </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Product Approvals</h1>
          <p className="text-gray-600">Review and approve supplier product submissions</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending Approvals</p>
                <p className="text-2xl font-bold">{pendingProducts.length}</p>
              </div>
              <Clock className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Approved Today</p>
                <p className="text-2xl font-bold">12</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Rejected Today</p>
                <p className="text-2xl font-bold">3</p>
              </div>
              <XCircle className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search by name, SKU, or supplier..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map(cat => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" onClick={() => {
              setSearchTerm('');
              setCategoryFilter('all');
            }}>
              <X className="w-4 h-4 mr-2" />
              Clear Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Products List */}
      <Card>
        <CardHeader>
          <CardTitle>Pending Product Approvals ({filteredProducts.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredProducts.map((product) => (
              <div key={product.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <img
                        src={product.images[0] || '/api/placeholder/100/100'}
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div>
                        <h3 className="font-semibold text-lg">{product.name}</h3>
                        <p className="text-sm text-gray-600">by {product.supplierName}</p>
                      </div>
                      <Badge className="bg-blue-100 text-blue-800 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        Pending Approval
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
                      <div>
                        <span className="font-medium">SKU:</span> {product.sku}
                      </div>
                      <div>
                        <span className="font-medium">Category:</span> {product.category}
                      </div>
                      <div>
                        <span className="font-medium">Price:</span> {formatPrice(product.price)}
                      </div>
                      <div>
                        <span className="font-medium">Stock:</span> {product.stock}
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <AlertTriangle className="w-4 h-4 text-orange-500" />
                        <span className="text-orange-600">
                          Time remaining: {getTimeRemaining(product.approvalDeadline)}
                        </span>
                      </div>
                      <span className="text-gray-500">
                        Submitted: {new Date(product.submittedAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2 ml-4">
                    <Dialog open={isReviewOpen && selectedProduct?.id === product.id} onOpenChange={(open) => {
                      setIsReviewOpen(open);
                      if (open) setSelectedProduct(product);
                    }}>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-1" />
                          Review
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle>Review Product: {product.name}</DialogTitle>
                        </DialogHeader>
                        <ProductReviewDialog
                          product={product}
                          onClose={() => setIsReviewOpen(false)}
                        />
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No pending approvals</h3>
              <p className="text-gray-600">All products have been reviewed.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminProductApprovals;

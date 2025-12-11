import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useProducts } from '@/contexts/ProductContext';
import { Button } from '@/ui/Button';
import { Input } from '@/ui/input';
import { Label } from '@/ui/Label';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/ui/Avatar';
import { Badge } from '@/ui/badge';
import { toast } from 'sonner';
import { User, Mail, Phone, MapPin, Edit, Save, X, Store, Package, Star, TrendingUp, Eye, ShoppingCart } from 'lucide-react';
import { formatPrice } from '@/utils/helpers';

const Profile = () => {
  const { user } = useAuth();
  const { products } = useProducts();
  const [isEditing, setIsEditing] = useState(false);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    city: user?.city || '',
    country: user?.country || '',
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  // Mock store data for suppliers
  const storeData = {
    storeName: user?.role === 'supplier' ? `${user.name}'s Store` : '',
    storeDescription: 'Your trusted online marketplace for quality products',
    totalProducts: products.length,
    activeProducts: products.filter(p => p.stock > 0).length,
    totalSales: 1250,
    totalRevenue: 45678.90,
    averageRating: 4.6,
    storeRating: 4.8,
    joinedDate: user?.createdAt || new Date().toISOString(),
  };

  // Get supplier's products
  const supplierProducts = products.filter(product =>
    product.supplierName?.toLowerCase().includes(user?.name?.toLowerCase() || '')
  );

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = () => {
    // Here you would typically save to backend
    console.log('Saving profile:', profileData);
    toast.success('Profile updated successfully!');
    setIsEditing(false);
  };

  const handleCancel = () => {
    setProfileData({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      address: user?.address || '',
      city: user?.city || '',
      country: user?.country || '',
    });
    setIsEditing(false);
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUpdatePassword = async () => {
    // Validation
    if (!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword) {
      toast.error('Please fill in all password fields');
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      toast.error('New password must be at least 6 characters long');
      return;
    }

    setIsUpdatingPassword(true);

    try {
      // Here you would typically call your backend API to update the password
      // For now, we'll simulate the API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // In a real app, you would send the current password and new password to the backend
      console.log('Updating password for user:', user.email);

      // Clear the form
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });

      toast.success('Password updated successfully!');
    } catch (error) {
      toast.error('Failed to update password. Please try again.');
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Please Login</h2>
          <p className="text-gray-600">You need to be logged in to view your profile.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Profile</h1>
          <p className="text-gray-600">Manage your account information and preferences</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Overview */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <Avatar className="w-24 h-24 mx-auto mb-4">
                    <AvatarImage src="" />
                    <AvatarFallback className="text-2xl">
                      {user.name?.charAt(0)?.toUpperCase() || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <h3 className="text-xl font-semibold mb-2">{user.name}</h3>
                  <Badge variant={user.role === 'supplier' ? 'default' : 'secondary'} className="mb-4">
                    {user.role === 'supplier' ? 'Seller' : 'Customer'}
                  </Badge>
                  <p className="text-sm text-gray-600 mb-4">{user.email}</p>
                  <div className="text-sm text-gray-500">
                    Member since {new Date(user.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Profile Details */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="personal" className="w-full">
              <TabsList className={`grid w-full ${user?.role === 'supplier' ? 'grid-cols-3' : 'grid-cols-2'}`}>
                <TabsTrigger value="personal">Personal Information</TabsTrigger>
                {user?.role === 'supplier' && (
                  <TabsTrigger value="store">Store Information</TabsTrigger>
                )}
                <TabsTrigger value="security">Security</TabsTrigger>
              </TabsList>

              <TabsContent value="personal">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle>Personal Information</CardTitle>
                      {!isEditing ? (
                        <Button onClick={() => setIsEditing(true)} size="sm">
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                      ) : (
                        <div className="flex space-x-2">
                          <Button onClick={handleSave} size="sm">
                            <Save className="w-4 h-4 mr-2" />
                            Save
                          </Button>
                          <Button onClick={handleCancel} variant="outline" size="sm">
                            <X className="w-4 h-4 mr-2" />
                            Cancel
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name">Full Name</Label>
                        <div className="flex items-center mt-1">
                          <User className="w-4 h-4 text-gray-400 mr-2" />
                          <Input
                            id="name"
                            name="name"
                            value={profileData.name}
                            onChange={handleInputChange}
                            disabled={!isEditing}
                            className={!isEditing ? 'bg-gray-50' : ''}
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="email">Email Address</Label>
                        <div className="flex items-center mt-1">
                          <Mail className="w-4 h-4 text-gray-400 mr-2" />
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={profileData.email}
                            onChange={handleInputChange}
                            disabled={!isEditing}
                            className={!isEditing ? 'bg-gray-50' : ''}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <div className="flex items-center mt-1">
                          <Phone className="w-4 h-4 text-gray-400 mr-2" />
                          <Input
                            id="phone"
                            name="phone"
                            value={profileData.phone}
                            onChange={handleInputChange}
                            disabled={!isEditing}
                            placeholder="Enter your phone number"
                            className={!isEditing ? 'bg-gray-50' : ''}
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="country">Country</Label>
                        <div className="flex items-center mt-1">
                          <MapPin className="w-4 h-4 text-gray-400 mr-2" />
                          <Input
                            id="country"
                            name="country"
                            value={profileData.country}
                            onChange={handleInputChange}
                            disabled={!isEditing}
                            placeholder="Enter your country"
                            className={!isEditing ? 'bg-gray-50' : ''}
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="address">Address</Label>
                      <div className="flex items-center mt-1">
                        <MapPin className="w-4 h-4 text-gray-400 mr-2" />
                        <Input
                          id="address"
                          name="address"
                          value={profileData.address}
                          onChange={handleInputChange}
                          disabled={!isEditing}
                          placeholder="Enter your address"
                          className={!isEditing ? 'bg-gray-50' : ''}
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="city">City</Label>
                      <div className="flex items-center mt-1">
                        <MapPin className="w-4 h-4 text-gray-400 mr-2" />
                        <Input
                          id="city"
                          name="city"
                          value={profileData.city}
                          onChange={handleInputChange}
                          disabled={!isEditing}
                          placeholder="Enter your city"
                          className={!isEditing ? 'bg-gray-50' : ''}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {user?.role === 'supplier' && (
                <TabsContent value="store">
                  <div className="space-y-6">
                    {/* Store Overview */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Store className="w-5 h-5 mr-2" />
                          Store Overview
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <h3 className="text-lg font-semibold mb-2">{storeData.storeName}</h3>
                            <p className="text-gray-600 mb-4">{storeData.storeDescription}</p>
                            <div className="flex items-center mb-2">
                              <Star className="w-4 h-4 text-yellow-500 mr-1" />
                              <span className="font-medium">{storeData.storeRating}</span>
                              <span className="text-gray-500 ml-1">store rating</span>
                            </div>
                            <p className="text-sm text-gray-500">
                              Joined {new Date(storeData.joinedDate).toLocaleDateString()}
                            </p>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="text-center p-4 bg-blue-50 rounded-lg">
                              <Package className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                              <div className="text-2xl font-bold text-blue-600">{storeData.totalProducts}</div>
                              <div className="text-sm text-gray-600">Total Products</div>
                            </div>
                            <div className="text-center p-4 bg-green-50 rounded-lg">
                              <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
                              <div className="text-2xl font-bold text-green-600">{storeData.totalSales}</div>
                              <div className="text-sm text-gray-600">Total Sales</div>
                            </div>
                            <div className="text-center p-4 bg-purple-50 rounded-lg">
                              <Eye className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                              <div className="text-2xl font-bold text-purple-600">{storeData.activeProducts}</div>
                              <div className="text-sm text-gray-600">Active Products</div>
                            </div>
                            <div className="text-center p-4 bg-orange-50 rounded-lg">
                              <ShoppingCart className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                              <div className="text-2xl font-bold text-orange-600">{formatPrice(storeData.totalRevenue)}</div>
                              <div className="text-sm text-gray-600">Total Revenue</div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Uploaded Products */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Package className="w-5 h-5 mr-2" />
                          My Products ({supplierProducts.length})
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        {supplierProducts.length > 0 ? (
                          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {supplierProducts.map((product) => (
                              <div key={product.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                                <img
                                  src={product.images[0]}
                                  alt={product.name}
                                  className="w-full h-32 object-cover rounded-md mb-3"
                                />
                                <h4 className="font-medium text-sm mb-1 line-clamp-2">{product.name}</h4>
                                <div className="flex items-center justify-between mb-2">
                                  <span className="font-bold text-green-600">{formatPrice(product.price)}</span>
                                  <Badge variant="outline" className="text-xs">
                                    {product.category}
                                  </Badge>
                                </div>
                                <div className="flex items-center justify-between text-sm text-gray-600">
                                  <div className="flex items-center">
                                    <Star className="w-3 h-3 text-yellow-500 mr-1" />
                                    <span>{product.rating}</span>
                                  </div>
                                  <span>Stock: {product.stock}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-center py-8">
                            <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-gray-900 mb-2">No products uploaded yet</h3>
                            <p className="text-gray-600">Start selling by uploading your first product!</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              )}

              <TabsContent value="security">
                <Card>
                  <CardHeader>
                    <CardTitle>Security Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <Label htmlFor="currentPassword">Current Password</Label>
                      <Input
                        id="currentPassword"
                        type="password"
                        placeholder="Enter current password"
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="newPassword">New Password</Label>
                      <Input
                        id="newPassword"
                        type="password"
                        placeholder="Enter new password"
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="confirmPassword">Confirm New Password</Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="Confirm new password"
                        className="mt-1"
                      />
                    </div>

                    <Button>Update Password</Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

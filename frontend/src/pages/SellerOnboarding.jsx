import React, { useState } from 'react';
import { Button } from '@/ui/Button';
import { Input } from '@/ui/input';
import { Textarea } from '@/ui/Textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';
import { Label } from '@/ui/Label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/ui/Select';
import { Progress } from '@/ui/progress';
import { toast } from 'sonner';
import { Store, Package, CreditCard, CheckCircle, Upload, Image as ImageIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SellerOnboarding = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [onboardingData, setOnboardingData] = useState({
    // Step 1: Store Setup
    storeName: '',
    storeDescription: '',
    storeLogo: null,
    storeBanner: null,

    // Step 2: First Product
    productName: '',
    productDescription: '',
    productPrice: '',
    productCategory: '',
    productImage: null,

    // Step 3: Payment Information
    paymentMethod: '',
    accountHolderName: '',
    accountNumber: '',
    bankName: '',
    branchCode: '',
  });

  const steps = [
    { id: 1, title: 'Store Setup', icon: Store, description: 'Set up your store information' },
    { id: 2, title: 'Add First Product', icon: Package, description: 'Create your first product listing' },
    { id: 3, title: 'Payment Setup', icon: CreditCard, description: 'Configure payment information' },
    { id: 4, title: 'Complete', icon: CheckCircle, description: 'Finish setup and go to dashboard' },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setOnboardingData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSelectChange = (name, value) => {
    setOnboardingData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (name, file) => {
    setOnboardingData(prev => ({
      ...prev,
      [name]: file
    }));
  };

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    // Here you would typically save all the onboarding data to the backend
    console.log('Onboarding completed:', onboardingData);
    toast.success('Welcome to our marketplace! Your seller account is now active.');
    navigate('/supplier');
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="storeName">Store Name *</Label>
              <Input
                id="storeName"
                name="storeName"
                value={onboardingData.storeName}
                onChange={handleInputChange}
                required
                className="mt-1"
                placeholder="Enter your store name"
              />
            </div>

            <div>
              <Label htmlFor="storeDescription">Store Description *</Label>
              <Textarea
                id="storeDescription"
                name="storeDescription"
                value={onboardingData.storeDescription}
                onChange={handleInputChange}
                required
                className="mt-1"
                rows={4}
                placeholder="Describe your store and what you sell..."
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label>Store Logo</Label>
                <div className="mt-1 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Upload store logo</p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange('storeLogo', e.target.files[0])}
                    className="mt-2"
                  />
                </div>
              </div>

              <div>
                <Label>Store Banner</Label>
                <div className="mt-1 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <ImageIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Upload store banner</p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange('storeBanner', e.target.files[0])}
                    className="mt-2"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="productName">Product Name *</Label>
              <Input
                id="productName"
                name="productName"
                value={onboardingData.productName}
                onChange={handleInputChange}
                required
                className="mt-1"
                placeholder="Enter product name"
              />
            </div>

            <div>
              <Label htmlFor="productDescription">Product Description *</Label>
              <Textarea
                id="productDescription"
                name="productDescription"
                value={onboardingData.productDescription}
                onChange={handleInputChange}
                required
                className="mt-1"
                rows={4}
                placeholder="Describe your product..."
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="productPrice">Price (PKR) *</Label>
                <Input
                  id="productPrice"
                  name="productPrice"
                  type="number"
                  value={onboardingData.productPrice}
                  onChange={handleInputChange}
                  required
                  className="mt-1"
                  placeholder="0.00"
                />
              </div>

              <div>
                <Label htmlFor="productCategory">Category *</Label>
                <Select onValueChange={(value) => handleSelectChange('productCategory', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="electronics">Electronics</SelectItem>
                    <SelectItem value="fashion">Fashion</SelectItem>
                    <SelectItem value="home">Home & Garden</SelectItem>
                    <SelectItem value="sports">Sports</SelectItem>
                    <SelectItem value="books">Books</SelectItem>
                    <SelectItem value="beauty">Beauty</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label>Product Image</Label>
              <div className="mt-1 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Upload product image</p>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileChange('productImage', e.target.files[0])}
                  className="mt-2"
                />
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="paymentMethod">Payment Method *</Label>
              <Select onValueChange={(value) => handleSelectChange('paymentMethod', value)}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select payment method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bank">Bank Transfer</SelectItem>
                  <SelectItem value="jazzcash">JazzCash</SelectItem>
                  <SelectItem value="easypaisa">EasyPaisa</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="accountHolderName">Account Holder Name *</Label>
              <Input
                id="accountHolderName"
                name="accountHolderName"
                value={onboardingData.accountHolderName}
                onChange={handleInputChange}
                required
                className="mt-1"
                placeholder="Enter account holder name"
              />
            </div>

            <div>
              <Label htmlFor="accountNumber">Account Number *</Label>
              <Input
                id="accountNumber"
                name="accountNumber"
                value={onboardingData.accountNumber}
                onChange={handleInputChange}
                required
                className="mt-1"
                placeholder="Enter account number"
              />
            </div>

            {onboardingData.paymentMethod === 'bank' && (
              <>
                <div>
                  <Label htmlFor="bankName">Bank Name *</Label>
                  <Input
                    id="bankName"
                    name="bankName"
                    value={onboardingData.bankName}
                    onChange={handleInputChange}
                    required
                    className="mt-1"
                    placeholder="Enter bank name"
                  />
                </div>

                <div>
                  <Label htmlFor="branchCode">Branch Code *</Label>
                  <Input
                    id="branchCode"
                    name="branchCode"
                    value={onboardingData.branchCode}
                    onChange={handleInputChange}
                    required
                    className="mt-1"
                    placeholder="Enter branch code"
                  />
                </div>
              </>
            )}
          </div>
        );

      case 4:
        return (
          <div className="text-center space-y-6">
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto" />
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Setup Complete!</h3>
              <p className="text-gray-600">
                Congratulations! Your seller account is now ready. You can start selling your products immediately.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h4 className="font-semibold mb-4">What happens next?</h4>
              <ul className="text-left space-y-2 text-sm text-gray-600">
                <li>✓ Your store is now live on our marketplace</li>
                <li>✓ Customers can discover and purchase your products</li>
                <li>✓ You can manage orders and track sales from your dashboard</li>
                <li>✓ Add more products to expand your catalog</li>
              </ul>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Seller Onboarding</h1>
          <p className="text-gray-600">Complete these steps to start selling on our marketplace</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-4">
            {steps.map((step) => (
              <div key={step.id} className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                  currentStep >= step.id ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  <step.icon className="w-5 h-5" />
                </div>
                <span className={`text-sm font-medium ${
                  currentStep >= step.id ? 'text-blue-600' : 'text-gray-600'
                }`}>
                  {step.title}
                </span>
              </div>
            ))}
          </div>
          <Progress value={(currentStep / 4) * 100} className="h-2" />
        </div>

        {/* Step Content */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              {React.createElement(steps[currentStep - 1].icon, { className: "w-6 h-6" })}
              <span>{steps[currentStep - 1].title}</span>
            </CardTitle>
            <p className="text-gray-600">{steps[currentStep - 1].description}</p>
          </CardHeader>
          <CardContent>
            {renderStepContent()}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              {currentStep > 1 && (
                <Button variant="outline" onClick={prevStep}>
                  Previous
                </Button>
              )}

              {currentStep < 4 ? (
                <Button onClick={nextStep} className="ml-auto">
                  Next Step
                </Button>
              ) : (
                <Button onClick={handleComplete} className="ml-auto bg-green-600 hover:bg-green-700">
                  Go to Dashboard
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SellerOnboarding;

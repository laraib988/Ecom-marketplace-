
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProductProvider } from './contexts/ProductContext';
import { CartProvider } from './contexts/CartContext';
import { SupplierProvider } from './contexts/SupplierContext';

// Pages
import Home from './pages/Home';
import Products from './pages/Products';
import ProductPage from './pages/ProductPage';
import BecomeSeller from './pages/BecomeSeller';
import SellerOnboarding from './pages/SellerOnboarding';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import Profile from './pages/Profile';
import Orders from './pages/Orders';
import Supplier from './pages/Supplier/Supplier';
import SupplierProducts from './pages/Supplier/SupplierProducts';
import SupplierOrders from './pages/Supplier/SupplierOrders';
import SupplierAnalytics from './pages/Supplier/SupplierAnalytics';
import SupplierPromotions from './pages/Supplier/SupplierPromotions';
import SupplierPayments from './pages/Supplier/SupplierPayments';
import SupplierLayout from './components/SupplierLayout';
import LoginSignup from './pages/LoginSignup';
import NotFound from './pages/NotFound';
import AdminProductApprovals from './pages/Admin/AdminProductApprovals';
import AdminSupplierDashboard from './pages/Admin/AdminSupplierDashboard';

function App() {
  return (
    <AuthProvider>
      <ProductProvider>
        <CartProvider>
          <SupplierProvider>
            <Router>
            <div className="App">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/product/:id" element={<ProductPage />} />
                <Route path="/become-seller" element={<BecomeSeller />} />
                <Route path="/seller-onboarding" element={<SellerOnboarding />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/order-confirmation/:orderId" element={<OrderConfirmation />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/login" element={<LoginSignup />} />
                <Route path="/signup" element={<LoginSignup />} />

                {/* Supplier Routes */}
                <Route path="/supplier" element={<SupplierLayout />}>
                  <Route index element={<Supplier />} />
                  <Route path="products" element={<SupplierProducts />} />
                  <Route path="orders" element={<SupplierOrders />} />
                  <Route path="analytics" element={<SupplierAnalytics />} />
                  <Route path="promotions" element={<SupplierPromotions />} />
                  <Route path="payments" element={<SupplierPayments />} />
                </Route>

                {/* Admin Routes */}
                <Route path="/admin/supplier-dashboard" element={<AdminSupplierDashboard />} />
                {/* <Route path="/admin/product-approvals" element={<AdminProductApprovals />} /> */}

                {/* 404 Route */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
          </Router>
        </SupplierProvider>
        </CartProvider>
      </ProductProvider>
    </AuthProvider>
  );
}

export default App;

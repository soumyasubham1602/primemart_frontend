import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';

import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ProtectedPage } from './components/ProtectedPage';

import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { WishlistPage } from './pages/WishlistPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { OrdersPage } from './pages/OrdersPage';
import { OrderDetailPage } from './pages/OrderDetailPage';
import { TrackOrderPage } from './pages/TrackOrderPage';
import { AddressesPage } from './pages/AddressesPage';
import { ProfilePage } from './pages/ProfilePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';

import { DeliveryDashboardPage } from './pages/DeliveryDashboardPage';
import { DeliveryOrdersPage } from './pages/DeliveryOrdersPage';
import { DeliveryLocationSharePage } from './pages/DeliveryLocationSharePage';

import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AdminProductsPage } from './pages/AdminProductsPage';
import { AdminCategoriesPage } from './pages/AdminCategoriesPage';
import { AdminOrdersPage } from './pages/AdminOrdersPage';
import { AdminUsersPage } from './pages/AdminUsersPage';
import { AdminPaymentsPage } from './pages/AdminPaymentsPage';
import { AdminDeliveryPage } from './pages/AdminDeliveryPage';

import './styles/index.css';

export function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <div className="app-container">
              <Header />
              <main className="main-content">
                <Routes>
                  {/* Public Customer Routes */}
                  <Route path="/" element={<HomePage />} />
                  <Route path="/products" element={<ProductsPage />} />
                  <Route path="/products/:id" element={<ProductDetailPage />} />
                  <Route path="/cart" element={<CartPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />

                  {/* Protected Customer Routes */}
                  <Route path="/profile" element={<ProtectedPage><ProfilePage /></ProtectedPage>} />
                  <Route path="/addresses" element={<ProtectedPage><AddressesPage /></ProtectedPage>} />
                  <Route path="/wishlist" element={<ProtectedPage><WishlistPage /></ProtectedPage>} />
                  <Route path="/checkout" element={<ProtectedPage><CheckoutPage /></ProtectedPage>} />
                  <Route path="/orders/confirmation/:id" element={<ProtectedPage><OrderConfirmationPage /></ProtectedPage>} />
                  <Route path="/orders" element={<ProtectedPage><OrdersPage /></ProtectedPage>} />
                  <Route path="/orders/:id" element={<ProtectedPage><OrderDetailPage /></ProtectedPage>} />
                  <Route path="/orders/:id/track" element={<ProtectedPage><TrackOrderPage /></ProtectedPage>} />

                  {/* Delivery Partner Portal Routes */}
                  <Route path="/delivery/dashboard" element={<ProtectedPage><DeliveryDashboardPage /></ProtectedPage>} />
                  <Route path="/delivery/orders" element={<ProtectedPage><DeliveryOrdersPage /></ProtectedPage>} />
                  <Route path="/delivery/location" element={<ProtectedPage><DeliveryLocationSharePage /></ProtectedPage>} />

                  {/* Admin Protected Routes */}
                  <Route path="/admin" element={<ProtectedPage adminOnly={true}><AdminDashboardPage /></ProtectedPage>} />
                  <Route path="/admin/products" element={<ProtectedPage adminOnly={true}><AdminProductsPage /></ProtectedPage>} />
                  <Route path="/admin/categories" element={<ProtectedPage adminOnly={true}><AdminCategoriesPage /></ProtectedPage>} />
                  <Route path="/admin/orders" element={<ProtectedPage adminOnly={true}><AdminOrdersPage /></ProtectedPage>} />
                  <Route path="/admin/users" element={<ProtectedPage adminOnly={true}><AdminUsersPage /></ProtectedPage>} />
                  <Route path="/admin/payments" element={<ProtectedPage adminOnly={true}><AdminPaymentsPage /></ProtectedPage>} />
                  <Route path="/admin/delivery" element={<ProtectedPage adminOnly={true}><AdminDeliveryPage /></ProtectedPage>} />
                </Routes>
              </main>
              <Footer />
            </div>
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;

import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { ToastProvider } from './contexts/ToastContext';
import { CartProvider } from './contexts/CartContext';
import { WishlistProvider } from './contexts/WishlistContext';
import { AuthProvider } from './contexts/AuthContext';
import { Category } from './types';
import { store } from './services/store';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import BrowsePage from './pages/BrowsePage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import OrdersPage from './pages/OrdersPage';
import WishlistPage from './pages/WishlistPage';
import AccountPage from './pages/AccountPage';
import AdminPage from './pages/AdminPage';
import NotFoundPage from './pages/NotFoundPage';

function StorefrontLayout({ children }: { children: React.ReactNode }) {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    const unsub = store.entities.Category.subscribe(setCategories, 'sort_order');
    return unsub;
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar categories={categories} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ToastProvider>
          <AuthProvider>
            <CartProvider>
              <WishlistProvider>
                <BrowserRouter>
                  <ScrollToTop />
                  <Routes>
                    <Route
                      path="/"
                      element={
                        <StorefrontLayout>
                          <HomePage />
                        </StorefrontLayout>
                      }
                    />
                    <Route
                      path="/browse"
                      element={
                        <StorefrontLayout>
                          <BrowsePage />
                        </StorefrontLayout>
                      }
                    />
                    <Route
                      path="/product/:id"
                      element={
                        <StorefrontLayout>
                          <ProductDetailPage />
                        </StorefrontLayout>
                      }
                    />
                    <Route
                      path="/cart"
                      element={
                        <StorefrontLayout>
                          <CartPage />
                        </StorefrontLayout>
                      }
                    />
                    <Route
                      path="/checkout"
                      element={
                        <StorefrontLayout>
                          <CheckoutPage />
                        </StorefrontLayout>
                      }
                    />
                    <Route
                      path="/order-success/:id"
                      element={
                        <StorefrontLayout>
                          <OrderSuccessPage />
                        </StorefrontLayout>
                      }
                    />
                    <Route
                      path="/orders"
                      element={
                        <StorefrontLayout>
                          <OrdersPage />
                        </StorefrontLayout>
                      }
                    />
                    <Route
                      path="/wishlist"
                      element={
                        <StorefrontLayout>
                          <WishlistPage />
                        </StorefrontLayout>
                      }
                    />
                    <Route
                      path="/account"
                      element={
                        <StorefrontLayout>
                          <AccountPage />
                        </StorefrontLayout>
                      }
                    />
                    <Route path="/admin" element={<AdminPage />} />
                    <Route
                      path="*"
                      element={
                        <StorefrontLayout>
                          <NotFoundPage />
                        </StorefrontLayout>
                      }
                    />
                  </Routes>
                </BrowserRouter>
              </WishlistProvider>
            </CartProvider>
          </AuthProvider>
        </ToastProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

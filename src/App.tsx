import { useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { UIProvider } from './context/UIContext';
import { Header } from './components/layout/Header';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { JournalPage } from './pages/JournalPage';
import { AccountPage } from './pages/AccountPage';
import { WishlistPage } from './pages/WishlistPage';
import { ContactPage } from './pages/ContactPage';
import { Footer } from './components/layout/Footer';
import { MobileMenu } from './components/layout/MobileMenu';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { BuyTemplateButton } from './components/layout/BuyTemplateButton';
import { CartDrawer } from './components/layout/CartDrawer';
import { SearchModal } from './components/layout/SearchModal';
import { QuickViewModal } from './components/products/QuickViewModal';
import { ToastContainer } from './components/common/ToastContainer';


function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <CartProvider>
          <WishlistProvider>
            <UIProvider>
              <ScrollToTop />
              <div className="min-h-screen flex flex-col bg-white text-[#111111]">
                <Header />
                <main className="flex-1">
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/products" element={<ProductsPage />} />
                    <Route path="/product/:slug" element={<ProductDetailPage />} />
                    <Route path="/blog" element={<JournalPage />} />
                    <Route path="/account" element={<AccountPage />} />
                    <Route path="/wishlist" element={<WishlistPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="*" element={<HomePage />} />
                  </Routes>
                </main>
                <Footer />
              </div>

              {/* Global Overlays, Modals & Persistent Floating UI */}
              <MobileMenu />
              <MobileBottomNav />
              <BuyTemplateButton />
              <CartDrawer />
              <SearchModal />
              <QuickViewModal />
              <ToastContainer />
            </UIProvider>
          </WishlistProvider>
        </CartProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
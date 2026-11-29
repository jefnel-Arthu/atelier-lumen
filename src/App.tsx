/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { Storefront } from './components/Storefront';
import { OrderTrackingView } from './components/OrderTrackingView';
import { CustomerPortal } from './components/CustomerPortal';
import { AdminDashboard } from './components/AdminDashboard';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { SecureCheckoutModal } from './components/SecureCheckoutModal';
import { EmailNotificationDrawer } from './components/EmailNotificationDrawer';
import { Footer } from './components/Footer';

const MainContent: React.FC = () => {
  const { currentView } = useStore();

  return (
    <div className="min-h-screen flex flex-col bg-gray-100 text-gray-900 selection:bg-red-100 selection:text-gray-900">
      {/* Top Bar Navigation */}
      <Navbar />

      {/* Dynamic View Router */}
      <main className="flex-1">
        {currentView === 'shop' && <Storefront />}
        {currentView === 'tracking' && <OrderTrackingView />}
        {currentView === 'customer' && <CustomerPortal />}
        {currentView === 'admin' && <AdminDashboard />}
      </main>

      {/* Global Modals & Drawers */}
      <ProductModal />
      <CartDrawer />
      <SecureCheckoutModal />
      <EmailNotificationDrawer />

      {/* Site Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <MainContent />
    </StoreProvider>
  );
}

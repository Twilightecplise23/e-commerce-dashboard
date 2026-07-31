import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import KpiGrid from './components/KpiGrid';
import AnalyticsCharts from './components/AnalyticsCharts';
import OrdersTable from './components/OrdersTable';
import TopProducts from './components/TopProducts';

import OrderModal from './components/OrderModal';
import AddProductModal from './components/modals/AddProductModal';
import NewOrderModal from './components/modals/NewOrderModal';
import NewPromoModal from './components/modals/NewPromoModal';
import CustomerModal from './components/modals/CustomerModal';
import Toast from './components/Toast';

import AnalyticsView from './views/AnalyticsView';
import ProductsView from './views/ProductsView';
import CustomersView from './views/CustomersView';
import MarketingView from './views/MarketingView';
import SettingsView from './views/SettingsView';

import { 
  INITIAL_PRODUCTS, 
  INITIAL_ORDERS, 
  INITIAL_CUSTOMERS, 
  INITIAL_PROMOTIONS, 
  INITIAL_SETTINGS 
} from './data/initialData';

import { NOTIFICATIONS } from './data/mockData';
import './style.css';

export default function App() {
  const [theme, setTheme] = useState('light');
  const [activeTab, setActiveTab] = useState('overview');
  const [dateFilter, setDateFilter] = useState('Last 30 Days');
  const [searchQuery, setSearchQuery] = useState('');

  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
  const [promotions, setPromotions] = useState(INITIAL_PROMOTIONS);
  const [settings, setSettings] = useState(INITIAL_SETTINGS);
  const [notifications, setNotifications] = useState(NOTIFICATIONS);

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [isNewOrderOpen, setIsNewOrderOpen] = useState(false);
  const [isNewPromoOpen, setIsNewPromoOpen] = useState(false);

  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleAddProduct = (newProd) => {
    setProducts(prev => [newProd, ...prev]);
    showToast(`Product "${newProd.name}" added to catalog!`, 'success');
  };

  const handleAddOrder = (newOrder) => {
    setOrders(prev => [newOrder, ...prev]);
    showToast(`Order ${newOrder.id} created for ${newOrder.customerName}!`, 'success');
  };

  const handleAddPromo = (newPromo) => {
    setPromotions(prev => [newPromo, ...prev]);
    showToast(`Coupon Code ${newPromo.code} created!`, 'success');
  };

  const handleRestockProduct = (productId) => {
    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        const updatedStock = p.stock + 50;
        showToast(`Restocked +50 units for ${p.name}. Stock is now ${updatedStock}.`, 'success');
        return { ...p, stock: updatedStock };
      }
      return p;
    }));
  };

  const handleDeleteProduct = (productId) => {
    const prod = products.find(p => p.id === productId);
    setProducts(prev => prev.filter(p => p.id !== productId));
    showToast(`Deleted ${prod ? prod.name : 'product'} from catalog.`, 'info');
  };

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return { ...o, status: newStatus };
      }
      return o;
    }));
    showToast(`Updated Order ${orderId} status to "${newStatus}".`, 'success');
  };

  const handleTogglePromoStatus = (promoId) => {
    setPromotions(prev => prev.map(p => {
      if (p.id === promoId) {
        const nextStatus = p.status === 'Active' ? 'Expired' : 'Active';
        showToast(`Promo Code ${p.code} status changed to ${nextStatus}.`, 'info');
        return { ...p, status: nextStatus };
      }
      return p;
    }));
  };

  const handleSaveSettings = (newSettings) => {
    setSettings(newSettings);
    showToast('Store administrative settings saved successfully!', 'success');
  };

  const handleMarkNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
    showToast('All notifications marked as read.', 'info');
  };

  return (
    <div className="app-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="main-content">
        <Header 
          theme={theme}
          toggleTheme={toggleTheme}
          dateFilter={dateFilter}
          setDateFilter={setDateFilter}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onOpenAddProduct={() => setIsAddProductOpen(true)}
          onOpenNewOrder={() => setIsNewOrderOpen(true)}
          notifications={notifications}
          onMarkNotificationsRead={handleMarkNotificationsRead}
        />

        <div className="dashboard-body">
          {activeTab === 'overview' && (
            <>
              <KpiGrid orders={orders} />
              <AnalyticsCharts theme={theme} orders={orders} />
              <OrdersTable 
                orders={orders}
                onSelectOrder={setSelectedOrder} 
                externalSearchQuery={searchQuery}
                onOpenNewOrder={() => setIsNewOrderOpen(true)}
                onUpdateOrderStatus={handleUpdateOrderStatus}
              />
              <TopProducts 
                products={products}
                onRestock={handleRestockProduct}
              />
            </>
          )}

          {activeTab === 'analytics' && (
            <AnalyticsView theme={theme} orders={orders} />
          )}

          {activeTab === 'orders' && (
            <OrdersTable 
              orders={orders}
              onSelectOrder={setSelectedOrder} 
              externalSearchQuery={searchQuery}
              onOpenNewOrder={() => setIsNewOrderOpen(true)}
              onUpdateOrderStatus={handleUpdateOrderStatus}
            />
          )}

          {activeTab === 'products' && (
            <ProductsView 
              products={products}
              onAddProductClick={() => setIsAddProductOpen(true)}
              onRestock={handleRestockProduct}
              onDeleteProduct={handleDeleteProduct}
            />
          )}

          {activeTab === 'customers' && (
            <CustomersView 
              customers={customers}
              onSelectCustomer={setSelectedCustomer}
            />
          )}

          {activeTab === 'marketing' && (
            <MarketingView 
              promotions={promotions}
              onAddPromoClick={() => setIsNewPromoOpen(true)}
              onTogglePromoStatus={handleTogglePromoStatus}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsView 
              settings={settings}
              onSaveSettings={handleSaveSettings}
            />
          )}
        </div>
      </main>

      {selectedOrder && (
        <OrderModal 
          order={selectedOrder} 
          onClose={() => setSelectedOrder(null)} 
        />
      )}

      {selectedCustomer && (
        <CustomerModal 
          customer={selectedCustomer}
          orders={orders}
          onClose={() => setSelectedCustomer(null)}
        />
      )}

      {isAddProductOpen && (
        <AddProductModal 
          onClose={() => setIsAddProductOpen(false)}
          onAddProduct={handleAddProduct}
        />
      )}

      {isNewOrderOpen && (
        <NewOrderModal 
          products={products}
          onClose={() => setIsNewOrderOpen(false)}
          onAddOrder={handleAddOrder}
        />
      )}

      {isNewPromoOpen && (
        <NewPromoModal 
          onClose={() => setIsNewPromoOpen(false)}
          onAddPromo={handleAddPromo}
        />
      )}

      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  );
}

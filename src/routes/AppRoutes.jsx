import React from 'react';
import { Routes, Route } from 'react-router-dom';
import StorefrontLayout from '../layouts/StorefrontLayout';
import AdminLayout from '../layouts/AdminLayout';

// Storefront
import Home from '../pages/storefront/Home';
import ProductsList from '../pages/storefront/ProductsList';
import ProductDetail from '../pages/storefront/ProductDetail';
import PrintersList from '../pages/storefront/PrintersList';
import PrinterDetail from '../pages/storefront/PrinterDetail';
import PrinterInquiryForm from '../pages/storefront/PrinterInquiryForm';
import Cart from '../pages/storefront/Cart';
import Checkout from '../pages/storefront/Checkout';
import OrderConfirmation from '../pages/storefront/OrderConfirmation';
import OrderTracking from '../pages/storefront/OrderTracking';
import CustomRequestForm from '../pages/storefront/CustomRequestForm';
import CustomRequestConfirmation from '../pages/storefront/CustomRequestConfirmation'; // New
import CustomRequestStatus from '../pages/storefront/CustomRequestStatus';
import About from '../pages/storefront/About';
import Login from '../pages/storefront/Login';
import Register from '../pages/storefront/Register';
import Profile from '../pages/storefront/Profile';
import NotFound from '../pages/storefront/NotFound';

// Admin
import Dashboard from '../pages/admin/Dashboard';
import OrdersList from '../pages/admin/OrdersList';
import OrderDetail from '../pages/admin/OrderDetail';
import CustomRequestsList from '../pages/admin/CustomRequestsList';
import CustomRequestDetail from '../pages/admin/CustomRequestDetail';
import AdminProductsList from '../pages/admin/ProductsList';
import ProductForm from '../pages/admin/ProductForm';
import CategoriesList from '../pages/admin/CategoriesList'; // New
import Inventory from '../pages/admin/Inventory'; // New
import PrintersAdminList from '../pages/admin/PrintersAdminList';
import PrinterForm from '../pages/admin/PrinterForm';
import CustomersList from '../pages/admin/CustomersList';
import CustomerDetail from '../pages/admin/CustomerDetail';
import Reports from '../pages/admin/Reports'; // New
import AuditLog from '../pages/admin/AuditLog'; // New
import Settings from '../pages/admin/Settings';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<StorefrontLayout />}>
        <Route index element={<Home />} />
        <Route path="products" element={<ProductsList />} />
        <Route path="product/:id" element={<ProductDetail />} />
        <Route path="printers" element={<PrintersList />} />
        <Route path="printers/:id" element={<PrinterDetail />} />
        <Route path="printers/:id/inquiry" element={<PrinterInquiryForm />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="order-confirmation" element={<OrderConfirmation />} />
        <Route path="track-order" element={<OrderTracking />} />
        <Route path="custom-request" element={<CustomRequestForm />} />
        <Route
          path="custom-request-confirmation"
          element={<CustomRequestConfirmation />}
        />{' '}
        {/* New */}
        <Route path="track-custom-request" element={<CustomRequestStatus />} />
        <Route path="about" element={<About />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="profile" element={<Profile />} />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="orders" element={<OrdersList />} />
        <Route path="orders/:id" element={<OrderDetail />} />
        <Route path="custom-requests" element={<CustomRequestsList />} />
        <Route path="custom-requests/:id" element={<CustomRequestDetail />} />
        <Route path="products" element={<AdminProductsList />} />
        <Route path="products/new" element={<ProductForm />} />
        <Route path="products/edit/:id" element={<ProductForm />} />
        <Route path="categories" element={<CategoriesList />} /> {/* New */}
        <Route path="inventory" element={<Inventory />} /> {/* New */}
        <Route path="printers" element={<PrintersAdminList />} />
        <Route path="printers/new" element={<PrinterForm />} />
        <Route path="printers/edit/:id" element={<PrinterForm />} />
        <Route path="customers" element={<CustomersList />} />
        <Route path="customers/:id" element={<CustomerDetail />} />
        <Route path="reports" element={<Reports />} /> {/* New */}
        <Route path="audit-log" element={<AuditLog />} /> {/* New */}
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

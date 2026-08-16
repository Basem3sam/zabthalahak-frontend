import React from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { useAuth } from '../../features/auth/AuthContext';

export default function Dashboard() {
  const { data: orders } = useFetch('orders');
  const { data: customRequests } = useFetch('customRequests');
  const { data: products } = useFetch('products');
  const { user } = useAuth();

  const pendingOrders =
    orders?.filter((o) => o.orderStatus === 'PENDING_CONFIRMATION').length || 0;
  const processingOrders =
    orders?.filter((o) => o.orderStatus === 'PROCESSING').length || 0;
  const pendingRequests =
    customRequests?.filter(
      (r) => r.status === 'SUBMITTED' || r.status === 'UNDER_REVIEW',
    ).length || 0;
  const lowStockProducts =
    products?.filter((p) => p.fulfillmentType === 'READY_MADE' && p.stock <= 3)
      .length || 0;

  const stats = [
    {
      label: 'طلبات بانتظار التأكيد',
      count: pendingOrders,
      path: '/admin/orders',
      icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
      color: 'text-warning',
      bg: 'bg-warning/10',
      border: 'border-warning/20',
    },
    {
      label: 'طلبات قيد التجهيز',
      count: processingOrders,
      path: '/admin/orders',
      icon: 'M13 10V3L4 14h7v7l9-11h-7z',
      color: 'text-accent-alt',
      bg: 'bg-accent-alt/10',
      border: 'border-accent-alt/20',
    },
    {
      label: 'طلبات مخصصة للتقييم',
      count: pendingRequests,
      path: '/admin/custom-requests',
      icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2',
      color: 'text-accent',
      bg: 'bg-accent/10',
      border: 'border-accent/20',
    },
    {
      label: 'منتجات منخفضة المخزون',
      count: lowStockProducts,
      path: '/admin/inventory',
      icon: 'M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4',
      color: 'text-danger',
      bg: 'bg-danger/10',
      border: 'border-danger/20',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-black mb-1">
          مرحباً بعودتك، {user?.name || 'مدير النظام'} 👋
        </h1>
        <p className="text-text-muted text-sm md:text-base">
          هذا ملخص سريع لعمليات اليوم في ورشة ظبطهالك.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {stats.map((item, idx) => (
          <Link
            to={item.path}
            key={idx}
            className="card group hover:border-accent hover:-translate-y-1 transition-all duration-300 p-5 relative overflow-hidden"
          >
            <div
              className={`absolute -top-6 -left-6 w-24 h-24 ${item.bg} rounded-full blur-2xl group-hover:scale-150 transition-all duration-500`}
            ></div>
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div
                className={`w-11 h-11 rounded-xl ${item.bg} ${item.color} flex items-center justify-center mb-4 border ${item.border}`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d={item.icon}
                  />
                </svg>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-black text-text-primary mb-1">
                  {item.count}
                </p>
                <p className="text-text-muted text-xs md:text-sm font-medium leading-tight">
                  {item.label}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold">أحدث الطلبات</h3>
            <Link
              to="/admin/orders"
              className="btn-ghost !py-1.5 !px-3 text-xs"
            >
              عرض الكل
            </Link>
          </div>
          <div className="space-y-2">
            {orders?.slice(0, 4).map((order) => (
              <Link
                key={order.id}
                to={`/admin/orders/${order.id}`}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-surface-2 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-surface-2 flex items-center justify-center text-accent text-xs font-bold border border-border">
                    {order.customer.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-text-primary">
                      {order.customer.name}
                    </p>
                    <p className="text-xs text-text-muted font-mono" dir="ltr">
                      {order.id}
                    </p>
                  </div>
                </div>
                <span className="text-sm font-bold font-mono">
                  {order.total.toLocaleString()} EGP
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-bold mb-6">إجراءات سريعة</h3>
          <div className="space-y-3">
            <Link
              to="/admin/products/new"
              className="flex items-center justify-between p-3 rounded-xl bg-surface-2 hover:bg-accent/10 text-text-primary hover:text-accent transition-all group"
            >
              <span className="font-medium text-sm">إضافة منتج جديد</span>
              <span className="w-8 h-8 rounded-lg bg-surface group-hover:bg-accent/20 flex items-center justify-center transition-all">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  />
                </svg>
              </span>
            </Link>
            <Link
              to="/admin/printers/new"
              className="flex items-center justify-between p-3 rounded-xl bg-surface-2 hover:bg-accent/10 text-text-primary hover:text-accent transition-all group"
            >
              <span className="font-medium text-sm">إضافة طابعة جديدة</span>
              <span className="w-8 h-8 rounded-lg bg-surface group-hover:bg-accent/20 flex items-center justify-center transition-all">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  />
                </svg>
              </span>
            </Link>
            <Link
              to="/admin/categories"
              className="flex items-center justify-between p-3 rounded-xl bg-surface-2 hover:bg-accent/10 text-text-primary hover:text-accent transition-all group"
            >
              <span className="font-medium text-sm">إدارة التصنيفات</span>
              <span className="w-8 h-8 rounded-lg bg-surface group-hover:bg-accent/20 flex items-center justify-center transition-all">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2H7a2 2 0 00-2 2v2M18 8h.01"
                  />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

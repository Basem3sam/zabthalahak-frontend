import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import StatusBadge from '../../components/common/StatusBadge';
import {
  orderTransitions,
  paymentTransitions,
} from '../../utils/statusMappings';

export default function OrderDetail() {
  const { id } = useParams();
  const { data: orders, loading } = useFetch('orders');

  const [orderStatus, setOrderStatus] = useState('');
  const [paymentStatus, setPaymentStatus] = useState('');
  const [flash, setFlash] = useState('');

  useEffect(() => {
    if (orders) {
      const order = orders.find((o) => o.id === id);
      if (order) {
        setOrderStatus(order.orderStatus);
        setPaymentStatus(order.paymentStatus);
      }
    }
  }, [orders, id]);

  if (loading) return <p className="text-text-muted">جاري التحميل...</p>;
  const order = orders?.find((o) => o.id === id);

  if (!order) return <p className="text-text-muted">الطلب غير موجود.</p>;

  const handleOrderChange = (newStatus, type, label) => {
    if (type === 'danger' && !window.confirm(`هل أنت متأكد من ${label}؟`))
      return;
    setOrderStatus(newStatus);
    setFlash(`تم تحديث حالة الطلب إلى: ${label}`);
    setTimeout(() => setFlash(''), 3000);
  };

  const handlePaymentChange = (newStatus, label) => {
    setPaymentStatus(newStatus);
    setFlash(`تم تحديث حالة الدفع إلى: ${label}`);
    setTimeout(() => setFlash(''), 3000);
  };

  return (
    <div className="space-y-6 md:space-y-8">
      <Link to="/admin/orders" className="btn-ghost w-fit">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M14 5l7 7m0 0l-7 7m7-7H3"
          />
        </svg>
        العودة للطلبات
      </Link>

      {flash && (
        <div className="bg-success/20 border border-success/50 text-success px-4 py-3 rounded-xl">
          {flash}
        </div>
      )}

      <div className="card flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black mb-1">طلب #{order.id}</h1>
          <p className="text-text-muted text-sm">
            العميل: {order.customer.name} | {order.customer.phone}
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <span className="text-text-muted text-sm">الطلب:</span>
            <StatusBadge status={orderStatus} />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-text-muted text-sm">الدفع:</span>
            <StatusBadge status={paymentStatus} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2 card">
          <h2 className="text-xl font-bold mb-4">عناصر الطلب (Snapshot)</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse min-w-[400px]">
              <thead>
                <tr className="border-b border-border text-text-muted text-sm">
                  <th className="py-2">المنتج</th>
                  <th className="py-2">الرمز</th>
                  <th className="py-2">السعر</th>
                  <th className="py-2">الكمية</th>
                </tr>
              </thead>
              <tbody className="font-mono text-sm">
                {order.items.map((item, idx) => (
                  <tr key={idx} className="border-b border-border">
                    <td className="py-3">{item.name}</td>
                    <td className="py-3 ltr-content">{item.sku}</td>
                    <td className="py-3 ltr-content">
                      {item.price.toLocaleString()} EGP
                    </td>
                    <td className="py-3 ltr-content">{item.qty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="text-end mt-4 font-mono text-lg">
            المجموع:{' '}
            <span className="font-bold text-accent">
              {order.total.toLocaleString()} EGP
            </span>
          </div>
        </div>

        <div className="space-y-6 md:space-y-8">
          <div className="card">
            <h2 className="text-lg font-bold mb-4">إجراءات حالة الطلب</h2>
            <div className="flex flex-col gap-2">
              {(orderTransitions[orderStatus] || []).map((action) => (
                <button
                  key={action.to}
                  onClick={() =>
                    handleOrderChange(action.to, action.type, action.label)
                  }
                  className={`w-full py-2.5 rounded-xl transition-colors font-bold text-sm ${
                    action.type === 'danger'
                      ? 'bg-danger/10 text-danger hover:bg-danger/20'
                      : action.type === 'success'
                        ? 'bg-success/10 text-success hover:bg-success/20'
                        : 'bg-accent/10 text-accent hover:bg-accent/20'
                  }`}
                >
                  {action.label}
                </button>
              ))}
              {(!orderTransitions[orderStatus] ||
                orderTransitions[orderStatus].length === 0) && (
                <p className="text-text-muted text-sm text-center">
                  لا توجد إجراءات متاحة.
                </p>
              )}
            </div>
          </div>

          <div className="card">
            <h2 className="text-lg font-bold mb-4">إجراءات حالة الدفع</h2>
            <div className="flex flex-col gap-2">
              {(paymentTransitions[paymentStatus] || []).map((action) => (
                <button
                  key={action.to}
                  onClick={() => handlePaymentChange(action.to, action.label)}
                  className={`w-full py-2.5 rounded-xl transition-colors font-bold text-sm ${
                    action.type === 'danger'
                      ? 'bg-danger/10 text-danger hover:bg-danger/20'
                      : action.type === 'success'
                        ? 'bg-success/10 text-success hover:bg-success/20'
                        : 'bg-warning/10 text-warning hover:bg-warning/20'
                  }`}
                >
                  {action.label}
                </button>
              ))}
              {(!paymentTransitions[paymentStatus] ||
                paymentTransitions[paymentStatus].length === 0) && (
                <p className="text-text-muted text-sm text-center">
                  الدفع مكتمل.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

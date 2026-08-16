import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function OrderConfirmation() {
  const location = useLocation();
  // Read state passed from Checkout, fallback to defaults if accessed directly
  const { orderId, items, subtotal, customerName, customerPhone } =
    location.state || {
      orderId: 'ZB-UNKNOWN',
      items: [],
      subtotal: 0,
      customerName: '',
      customerPhone: '',
    };

  return (
    <div className="max-w-2xl mx-auto py-12 text-center">
      <div className="mb-8 flex justify-center">
        <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-12 w-12 text-success"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
      </div>

      <h1 className="text-3xl font-bold mb-2">تم استلام طلبك بنجاح!</h1>
      <p className="text-text-muted mb-8">
        شكراً لك {customerName || ''}، تم تسجيل طلبك في نظامنا.
      </p>

      <div className="bg-surface border border-black/10 dark:border-white/5 rounded-xl p-6 mb-8 text-start">
        <div className="flex justify-between items-center mb-4 pb-4 border-b border-black/10 dark:border-white/5">
          <span className="text-text-muted">رقم الطلب المرجعي:</span>
          <span className="font-mono font-bold text-accent ltr-content">
            {orderId}
          </span>
        </div>

        <h3 className="font-bold mb-4">ملخص الطلب:</h3>
        <div className="space-y-2 mb-4">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="flex justify-between text-text-muted text-sm"
            >
              <span>
                {item.name} (×{item.qty})
              </span>
              <span className="font-mono ltr-content">
                {(item.price * item.qty).toLocaleString()} EGP
              </span>
            </div>
          ))}
        </div>
        <div className="flex justify-between font-bold pt-4 border-t border-black/10 dark:border-white/5">
          <span>الإجمالي التقديري</span>
          <span className="font-mono ltr-content">
            {subtotal.toLocaleString()} EGP
          </span>
        </div>
      </div>

      <div className="bg-accent/10 border border-accent/30 rounded-lg p-4 mb-8 flex items-start gap-4 text-right">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 text-accent flex-shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <div>
          <h3 className="font-bold text-accent">الخطوة التالية</h3>
          <p className="text-text-primary text-sm mt-1">
            لا يتوفر دفع إلكتروني مباشر. سيقوم فريقنا بالتواصل معك على الرقم{' '}
            <span className="ltr-content font-mono">{customerPhone}</span>{' '}
            لتأكيد الطلب، تفاصيل الشحن، وطريقة الدفع.
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          to={`/track-order?id=${orderId}`}
          state={{ orderId, items, customerPhone }}
          className="btn-primary"
        >
          تتبع حالة الطلب
        </Link>
        <Link
          to="/products"
          className="px-6 py-3 rounded-lg bg-surface-2 text-text-primary hover:bg-bg transition"
        >
          متابعة التسوق
        </Link>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../features/cart/CartContext';

export default function Checkout() {
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const mockOrderId = `ZB-${Math.floor(1000 + Math.random() * 9000)}`;

    const itemsSnapshot = [...items];
    const subtotalSnapshot = subtotal;

    clearCart();

    navigate('/order-confirmation', {
      state: {
        orderId: mockOrderId,
        items: itemsSnapshot,
        subtotal: subtotalSnapshot,
        customerName: formData.name,
        customerPhone: formData.phone,
      },
    });
  };

  return (
    <div className="max-w-2xl mx-auto py-8 md:py-12">
      <h1 className="text-3xl font-bold mb-8">إتمام الطلب</h1>

      <div className="bg-accent/10 border border-accent/30 rounded-lg p-4 mb-8 flex items-start gap-4">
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
          <h3 className="font-bold text-accent">ملاحظة هامة بخصوص الدفع</h3>
          <p className="text-text-primary text-sm mt-1">
            لا يتوفر دفع إلكتروني مباشر. سيقوم الفريق بالتواصل معك هاتفياً
            لتأكيد الطلب وطريقة الدفع.
          </p>
        </div>
      </div>

      <div className="card mb-8">
        <h2 className="text-xl font-bold mb-4">ملخص السلة</h2>
        {items.length === 0 ? (
          <p className="text-text-muted">السلة فارغة.</p>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex justify-between text-text-muted"
              >
                <span>
                  {item.name} (×{item.qty})
                </span>
                <span className="font-mono">
                  {(item.price * item.qty).toLocaleString()} EGP
                </span>
              </div>
            ))}
            <div className="border-t border-border mt-2 pt-2 flex justify-between font-bold">
              <span>الإجمالي</span>
              <span className="font-mono">{subtotal.toLocaleString()} EGP</span>
            </div>
          </div>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 bg-surface p-8 rounded-xl border border-border"
      >
        <div>
          <label className="block text-text-muted mb-2">الاسم الكامل *</label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="input-field"
          />
        </div>
        <div>
          <label className="block text-text-muted mb-2">رقم الهاتف *</label>
          {/* Fixed RTL */}
          <input
            type="tel"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            className="input-field font-mono text-start"
            dir="ltr"
            placeholder="01XXXXXXXXX"
          />
        </div>
        <div>
          <label className="block text-text-muted mb-2">
            العنوان التفصيلي *
          </label>
          <textarea
            name="address"
            required
            rows="3"
            value={formData.address}
            onChange={handleChange}
            className="input-field"
          ></textarea>
        </div>
        <button
          type="submit"
          disabled={items.length === 0}
          className="btn-primary w-full text-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          تأكيد الطلب
        </button>
      </form>
    </div>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../features/cart/CartContext';

export default function Cart() {
  const { items, removeFromCart, increaseQty, decreaseQty, subtotal } =
    useCart();

  return (
    <div className="max-w-4xl mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8">سلة المشتريات</h1>
      {items.length === 0 ? (
        <div className="card text-center py-16">
          <p className="text-text-muted mb-6">سلتك فارغة حالياً.</p>
          <Link to="/products" className="btn-primary inline-block">
            تصفح المنتجات
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="card flex items-center gap-4">
                <div className="w-20 h-20 bg-bg rounded-lg flex items-center justify-center text-text-muted text-xs border border-border">
                  صورة
                </div>
                <div className="flex-1">
                  <h3 className="font-bold">{item.name}</h3>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-danger text-xs mt-2 hover:underline"
                  >
                    إزالة
                  </button>
                </div>

                {/* Fix: Quantity Editor */}
                <div className="flex items-center gap-3 border border-border rounded-lg p-1">
                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="w-8 h-8 flex items-center justify-center text-text-muted hover:text-accent transition font-bold text-lg"
                  >
                    -
                  </button>
                  <span className="font-mono w-8 text-center">{item.qty}</span>
                  <button
                    onClick={() => increaseQty(item.id)}
                    className="w-8 h-8 flex items-center justify-center text-text-muted hover:text-accent transition font-bold text-lg"
                  >
                    +
                  </button>
                </div>

                <div className="text-end w-24">
                  <p className="font-mono font-bold">
                    {(item.price * item.qty).toLocaleString()} EGP
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="lg:col-span-1">
            <div className="card sticky top-24">
              <h2 className="text-xl font-bold mb-4">ملخص الطلب</h2>
              <div className="flex justify-between mb-2 text-text-muted">
                <span>المجموع الفرعي</span>
                <span className="font-mono">
                  {subtotal.toLocaleString()} EGP
                </span>
              </div>
              <p className="text-text-muted text-xs mb-4 bg-warning/10 text-warning p-2 rounded-lg">
                * المجموع تقديري. يتم حساب السعر النهائي بدقة عند تأكيد الطلب.
              </p>
              <Link to="/checkout" className="btn-primary w-full block">
                إتمام الطلب
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

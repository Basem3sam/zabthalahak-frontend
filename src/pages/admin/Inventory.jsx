import React, { useState } from 'react';
import { useFetch } from '../../hooks/useFetch';

const FulfillmentBadge = ({ type }) => {
  if (type === 'READY_MADE')
    return (
      <span className="px-3 py-1 rounded-full bg-success/10 text-success text-xs font-bold border border-success/20">
        جاهز للشحن
      </span>
    );
  if (type === 'MADE_TO_ORDER')
    return (
      <span className="px-3 py-1 rounded-full bg-accent-alt/10 text-accent-alt text-xs font-bold border border-accent-alt/20">
        حسب الطلب
      </span>
    );
  return (
    <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold border border-accent/20">
      تصنيع خاص
    </span>
  );
};

export default function Inventory() {
  const { data: products, loading } = useFetch('products');
  const [editingId, setEditingId] = useState(null);
  const [stockValue, setStockValue] = useState(0);

  const handleEdit = (product) => {
    setEditingId(product.id);
    setStockValue(product.stock || 0);
  };

  const handleSave = (id) => {
    // Here you would typically call an API to update the product stock
    alert(`تم تحديث مخزون المنتج (${id}) إلى ${stockValue} قطعة (وهمياً)`);
    setEditingId(null);
  };

  if (loading) return <p className="text-text-muted">جاري التحميل...</p>;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-black">
          إدارة المخزون والتوفر
        </h1>
        <p className="text-text-muted mt-1">
          قم بتعديل الكميات وأوقات التنفيذ بسرعة دون الحاجة لدخول صفحة المنتج.
        </p>
      </div>

      <div className="card overflow-x-auto p-0">
        <table className="w-full text-start min-w-[700px]">
          <thead className="border-b border-border text-text-muted text-sm">
            <tr>
              <th className="p-5 font-bold">المنتج</th>
              <th className="p-5 font-bold">نوع التنفيذ</th>
              <th className="p-5 font-bold">حالة المخزون / التوفر</th>
              <th className="p-5 font-bold text-end">إجراء سريع</th>
            </tr>
          </thead>
          <tbody>
            {products?.map((p) => (
              <tr
                key={p.id}
                className="border-b border-border hover:bg-surface-2/30 transition-colors"
              >
                <td className="p-5 font-medium">{p.name}</td>
                <td className="p-5">
                  <FulfillmentBadge type={p.fulfillmentType} />
                </td>

                <td className="p-5 font-mono font-bold">
                  {editingId === p.id ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={stockValue}
                        onChange={(e) => setStockValue(e.target.value)}
                        className="input-field !py-1.5 !px-3 w-24 text-base"
                        autoFocus
                      />
                      <span className="text-text-muted text-sm">قطعة</span>
                    </div>
                  ) : p.fulfillmentType === 'READY_MADE' ? (
                    <span
                      className={p.stock <= 3 ? 'text-danger' : 'text-success'}
                    >
                      {p.stock} قطعة {p.stock <= 3 && '(منخفض)'}
                    </span>
                  ) : (
                    <span className="text-text-muted">حسب الطلب</span>
                  )}
                </td>

                <td className="p-5 text-end">
                  {editingId === p.id ? (
                    <div className="flex gap-2 justify-end">
                      <button
                        onClick={() => handleSave(p.id)}
                        className="btn-primary !py-1.5 !px-3 text-xs"
                      >
                        حفظ
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        className="btn-secondary !py-1.5 !px-3 text-xs"
                      >
                        إلغاء
                      </button>
                    </div>
                  ) : (
                    p.fulfillmentType === 'READY_MADE' && (
                      <button
                        onClick={() => handleEdit(p)}
                        className="btn-ghost !py-1.5 !px-3 text-xs"
                      >
                        تعديل الكمية
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-3.5 w-3.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                          />
                        </svg>
                      </button>
                    )
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

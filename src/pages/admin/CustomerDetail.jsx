import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';

export default function CustomerDetail() {
  const { id } = useParams();
  const { data: customers, loading } = useFetch('customers');

  if (loading) return <p className="text-text-muted">جاري التحميل...</p>;
  const customer = customers?.find((c) => c.id === id);
  if (!customer) return <p>العميل غير موجود</p>;

  const handleSaveNote = (e) => {
    e.preventDefault();
    alert('تم حفظ ملاحظة العميل (وهمياً)');
  };

  return (
    <div className="space-y-8">
      <Link to="/admin/customers" className="btn-ghost w-fit">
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
        العودة للعملاء
      </Link>

      <div className="card">
        <h1 className="text-2xl font-black mb-1">{customer.name}</h1>
        <p className="text-text-muted text-sm">عضو منذ: {customer.joinDate}</p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-sm">
          <div className="bg-surface-2 p-4 rounded-xl border border-border">
            <span className="text-text-muted block mb-1">رقم الهاتف</span>
            <span dir="ltr">{customer.phone}</span>
          </div>
          <div className="bg-surface-2 p-4 rounded-xl border border-border">
            <span className="text-text-muted block mb-1">
              البريد الإلكتروني
            </span>
            <span dir="ltr">{customer.email}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-bold mb-4">آخر الطلبات</h2>
          <Link to="/admin/orders" className="btn-ghost !py-2 !px-3 text-xs">
            عرض كل الطلبات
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
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </Link>
        </div>
        <form onSubmit={handleSaveNote} className="card">
          <h2 className="text-xl font-bold mb-4">ملاحظات داخلية</h2>
          <textarea
            className="input-field mb-4"
            rows="3"
            placeholder="أضف ملاحظة حول هذا العميل..."
          ></textarea>
          <button type="submit" className="btn-primary">
            حفظ الملاحظة
          </button>
        </form>
      </div>
    </div>
  );
}

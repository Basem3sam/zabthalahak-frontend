import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { useCart } from '../../features/cart/CartContext';

export default function PrinterDetail() {
  const { id } = useParams();
  const { data: printers, loading } = useFetch('printers');
  const { addToCart } = useCart();

  if (loading) return <p className="text-text-muted">جاري التحميل...</p>;
  const printer = printers?.find((p) => p.id === id);

  if (!printer) return <p className="text-text-muted">الطابعة غير موجودة.</p>;

  return (
    <div>
      <h1 className="text-4xl font-bold mb-2">{printer.name}</h1>
      <p className="text-text-muted mb-8">{printer.description}</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Image and Price */}
        <div className="lg:col-span-2 bg-surface h-96 rounded-xl flex items-center justify-center text-text-muted border border-white/5">
          صورة الطابعة
        </div>

        {/* Spec Sheet (UX 3.4) */}
        <div className="card">
          <h2 className="text-xl font-bold mb-4">المواصفات التقنية</h2>
          <div className="font-mono text-sm space-y-3">
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span className="text-text-muted">حجم الطباعة:</span>
              <span className="ltr-content">{printer.specs.buildVolume}</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span className="text-text-muted">التقنية:</span>
              <span className="ltr-content">{printer.specs.technology}</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span className="text-text-muted">المواد المدعومة:</span>
              <span className="ltr-content">{printer.specs.materials}</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span className="text-text-muted">الإلكترونيات:</span>
              <span className="ltr-content">{printer.specs.electronics}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">الضمان:</span>
              <span>{printer.specs.warranty}</span>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Logic (UX 3.4 & Open Question #15) */}
      <div className="mt-8 card flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <p className="text-2xl font-bold text-accent font-mono ltr-content">
            {printer.price.toLocaleString()} EGP
          </p>
          <p className="text-text-muted text-sm">
            وقت التسليم: {printer.leadTime}
          </p>
        </div>

        {printer.purchaseMode === 'DIRECT' ? (
          <button
            onClick={() => addToCart(printer)}
            className="btn-primary text-lg w-full md:w-auto"
          >
            أضف إلى السلة
          </button>
        ) : (
          <Link
            to={`/printers/${printer.id}/inquiry`}
            className="btn-primary text-lg w-full md:w-auto"
          >
            طلب الاستفسار عن الطابعة
          </Link>
        )}
      </div>
    </div>
  );
}

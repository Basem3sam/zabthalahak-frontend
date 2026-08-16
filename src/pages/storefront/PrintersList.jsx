import React from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import StatusBadge from '../../components/common/StatusBadge';

export default function PrintersList() {
  const { data: printers, loading } = useFetch('printers');

  if (loading) return <p className="text-text-muted">جاري التحميل...</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">طابعات ظبطهالك المخصصة</h1>
      <p className="text-text-muted mb-8">
        طابعات مصممة ومبنية يدوياً لضمان الجودة والأداء العالي.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {printers?.map((printer) => (
          <Link
            to={`/printers/${printer.id}`}
            key={printer.id}
            className="card hover:border-accent transition-all group flex flex-col md:flex-row gap-6"
          >
            <div className="bg-bg h-48 w-full md:w-48 rounded-lg flex items-center justify-center text-text-muted text-sm border border-white/5 shrink-0">
              صورة الطابعة
            </div>
            <div className="flex flex-col flex-1">
              <h3 className="font-bold text-xl mb-2 group-hover:text-accent">
                {printer.name}
              </h3>
              <p className="text-text-muted text-sm mb-4 line-clamp-2">
                {printer.description}
              </p>
              <div className="mt-auto flex justify-between items-center">
                <span className="text-accent font-mono ltr-content">
                  {printer.price.toLocaleString()} EGP
                </span>
                {printer.purchaseMode === 'DIRECT' ? (
                  <StatusBadge status="DELIVERED" /> // Represents Ready/Available
                ) : (
                  <StatusBadge status="PROCESSING" /> // Represents Custom/Inquiry
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

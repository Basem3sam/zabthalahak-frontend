import React from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';

export default function PrintersAdminList() {
  const { data: printers, loading } = useFetch('printers');

  if (loading) return <p className="text-text-muted">جاري التحميل...</p>;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl md:text-3xl font-black">إدارة الطابعات</h1>
        <Link to="/admin/printers/new" className="btn-primary">
          + إضافة طابعة جديدة
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {printers?.map((p) => (
          <div
            key={p.id}
            className="card flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
          >
            <div>
              <h3 className="font-bold text-lg">{p.name}</h3>
              <p className="text-text-muted text-sm font-mono">
                {p.price.toLocaleString()} EGP
              </p>
            </div>
            <Link
              to={`/admin/printers/edit/${p.id}`}
              className="btn-ghost !py-2 !px-3 text-xs"
            >
              تعديل المواصفات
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
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';

export default function CustomersList() {
  const { data: customers, loading } = useFetch('customers');

  if (loading) return <p className="text-text-muted">جاري التحميل...</p>;

  return (
    <div className="space-y-8">
      <h1 className="text-2xl md:text-3xl font-black">إدارة العملاء</h1>

      <div className="card overflow-x-auto p-0">
        <table className="w-full text-start min-w-[600px]">
          <thead className="border-b border-border text-text-muted text-sm">
            <tr>
              <th className="p-5 font-bold">اسم العميل</th>
              <th className="p-5 font-bold">رقم الهاتف</th>
              <th className="p-5 font-bold">البريد الإلكتروني</th>
              <th className="p-5 font-bold">عدد الطلبات</th>
              <th className="p-5 font-bold"></th>
            </tr>
          </thead>
          <tbody>
            {customers?.map((c) => (
              <tr
                key={c.id}
                className="border-b border-border hover:bg-surface-2/50 transition-colors"
              >
                <td className="p-5 font-medium">{c.name}</td>
                <td className="p-5 font-mono" dir="ltr">
                  {c.phone}
                </td>
                <td className="p-5 font-mono text-text-muted" dir="ltr">
                  {c.email}
                </td>
                <td className="p-5 text-center font-bold">{c.ordersCount}</td>
                <td className="p-5 text-end">
                  <Link
                    to={`/admin/customers/${c.id}`}
                    className="btn-ghost !py-2 !px-3 text-xs"
                  >
                    عرض الملف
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
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

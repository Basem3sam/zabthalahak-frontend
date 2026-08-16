import React from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import StatusBadge from '../../components/common/StatusBadge';

export default function ProductsList() {
  const { data: products, loading } = useFetch('products');

  if (loading) return <p className="text-text-muted">جاري التحميل...</p>;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl md:text-3xl font-black">إدارة المنتجات</h1>
        <Link to="/admin/products/new" className="btn-primary">
          + إضافة منتج جديد
        </Link>
      </div>

      <div className="card overflow-x-auto p-0">
        <table className="w-full text-start min-w-[600px]">
          <thead className="border-b border-border text-text-muted text-sm">
            <tr>
              <th className="p-5 font-bold">اسم المنتج</th>
              <th className="p-5 font-bold">الرمز (SKU)</th>
              <th className="p-5 font-bold">السعر</th>
              <th className="p-5 font-bold">نوع التنفيذ</th>
              <th className="p-5 font-bold"></th>
            </tr>
          </thead>
          <tbody>
            {products?.map((product) => (
              <tr
                key={product.id}
                className="border-b border-border hover:bg-surface-2/50 transition-colors"
              >
                <td className="p-5 font-medium">{product.name}</td>
                <td className="p-5 font-mono text-text-muted" dir="ltr">
                  {product.sku}
                </td>
                <td className="p-5 font-mono font-bold">
                  {product.price.toLocaleString()} EGP
                </td>
                <td className="p-5">
                  <StatusBadge
                    status={
                      product.fulfillmentType === 'READY_MADE'
                        ? 'DELIVERED'
                        : 'PROCESSING'
                    }
                  />
                </td>
                <td className="p-5 text-end">
                  <Link
                    to={`/admin/products/edit/${product.id}`}
                    className="btn-ghost !py-2 !px-3 text-xs"
                  >
                    تعديل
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
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import React from 'react';
import { useFetch } from '../../hooks/useFetch';

export default function Reports() {
  const { data: orders } = useFetch('orders');

  const totalRevenue =
    orders
      ?.filter((o) => o.paymentStatus === 'PAID')
      .reduce((sum, o) => sum + o.total, 0) || 0;
  const paidCount =
    orders?.filter((o) => o.paymentStatus === 'PAID').length || 0;
  const pendingCount =
    orders?.filter(
      (o) =>
        o.paymentStatus === 'PENDING' ||
        o.paymentStatus === 'AWAITING_CONFIRMATION',
    ).length || 0;

  const stats = [
    {
      label: 'إجمالي الإيرادات (المدفوع)',
      value: `${totalRevenue.toLocaleString()} EGP`,
      color: 'text-success',
      bg: 'bg-success/10',
    },
    {
      label: 'طلبات مدفوعة',
      value: paidCount,
      color: 'text-accent',
      bg: 'bg-accent/10',
    },
    {
      label: 'طلبات بانتظار الدفع',
      value: pendingCount,
      color: 'text-warning',
      bg: 'bg-warning/10',
    },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-2xl md:text-3xl font-black">التقارير المالية</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((s, idx) => (
          <div key={idx} className="card">
            <div
              className={`w-12 h-12 rounded-xl ${s.bg} ${s.color} flex items-center justify-center mb-4`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
            <p className="text-text-muted text-sm mb-1">{s.label}</p>
            <p className={`text-3xl font-black ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <h2 className="text-xl font-bold mb-4">تعريف المقاييس</h2>
        <ul className="text-text-muted text-sm space-y-2 list-disc list-inside">
          <li>
            إجمالي الإيرادات: مجموع المبالغ للطلبات التي تم تأكيد دفعها فقط
            (PAID).
          </li>
          <li>طلبات مدفوعة: عدد الطلبات التي حالتها الدفع (PAID).</li>
          <li>
            طلبات بانتظار الدفع: عدد الطلبات التي حالتها الدفع (PENDING أو
            AWAITING_CONFIRMATION).
          </li>
        </ul>
      </div>
    </div>
  );
}

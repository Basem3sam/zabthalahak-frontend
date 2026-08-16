import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import StatusBadge from '../../components/common/StatusBadge';

export default function OrdersList() {
  const { data: orders, loading } = useFetch('orders');
  const [search, setSearch] = useState('');
  const [orderFilter, setOrderFilter] = useState('ALL');
  const [payFilter, setPayFilter] = useState('ALL');

  if (loading) return <p className="text-text-muted">جاري تحميل الطلبات...</p>;

  const filteredOrders = orders?.filter((order) => {
    const matchesSearch =
      order.customer.name.includes(search) ||
      order.id.includes(search) ||
      order.customer.phone.includes(search);
    const matchesOrderFilter =
      orderFilter === 'ALL' || order.orderStatus === orderFilter;
    const matchesPayFilter =
      payFilter === 'ALL' || order.paymentStatus === payFilter;
    return matchesSearch && matchesOrderFilter && matchesPayFilter;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <h1 className="text-2xl md:text-3xl font-black">إدارة الطلبات</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <input
            type="text"
            placeholder="ابحث برقم الطلب، الاسم، أو الهاتف..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            // Fixed: Changed to col-span-2 to give text enough room
            className="input-field sm:col-span-2 lg:col-span-2"
          />
          <select
            value={orderFilter}
            onChange={(e) => setOrderFilter(e.target.value)}
            className="input-field"
          >
            <option value="ALL">كل حالات الطلب</option>
            <option value="PENDING_CONFIRMATION">بانتظار التأكيد</option>
            <option value="PROCESSING">قيد التجهيز</option>
            <option value="DELIVERED">تم التسليم</option>
          </select>
          <select
            value={payFilter}
            onChange={(e) => setPayFilter(e.target.value)}
            className="input-field"
          >
            <option value="ALL">كل حالات الدفع</option>
            <option value="PENDING">بانتظار الدفع</option>
            <option value="PAID">مدفوع</option>
          </select>
        </div>
      </div>

      {/* Desktop Table */}
      <div className="card hidden lg:block overflow-x-auto p-0">
        <table className="w-full text-start min-w-[800px]">
          <thead className="border-b border-border text-text-muted text-sm">
            <tr>
              <th className="p-5 font-bold">رقم الطلب</th>
              <th className="p-5 font-bold">العميل</th>
              <th className="p-5 font-bold">الهاتف</th>
              <th className="p-5 font-bold">المجموع</th>
              <th className="p-5 font-bold">حالة الطلب</th>
              <th className="p-5 font-bold">حالة الدفع</th>
              <th className="p-5 font-bold"></th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders?.map((order) => (
              <tr
                key={order.id}
                className="border-b border-border hover:bg-surface-2/50 transition-colors"
              >
                <td className="p-5 font-mono text-accent font-bold">
                  {order.id}
                </td>
                <td className="p-5 font-medium">{order.customer.name}</td>
                <td className="p-5 font-mono text-text-muted" dir="ltr">
                  {order.customer.phone}
                </td>
                <td className="p-5 font-mono font-bold">
                  {order.total.toLocaleString()} EGP
                </td>
                <td className="p-5">
                  <StatusBadge status={order.orderStatus} />
                </td>
                <td className="p-5">
                  <StatusBadge status={order.paymentStatus} />
                </td>
                <td className="p-5 text-end">
                  <Link
                    to={`/admin/orders/${order.id}`}
                    className="btn-ghost !py-2 !px-3 text-xs"
                  >
                    عرض التفاصيل
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="lg:hidden space-y-4">
        {filteredOrders?.map((order) => (
          <div key={order.id} className="card flex flex-col gap-3">
            <div className="flex justify-between items-start pb-3 border-b border-border">
              <div>
                <p className="font-mono text-accent text-lg font-bold">
                  {order.id}
                </p>
                <p className="font-bold text-text-primary">
                  {order.customer.name}
                </p>
                <p className="text-text-muted text-sm font-mono" dir="ltr">
                  {order.customer.phone}
                </p>
              </div>
              <div className="flex flex-col gap-2 items-end">
                <StatusBadge status={order.orderStatus} />
                <StatusBadge status={order.paymentStatus} />
              </div>
            </div>
            <div className="flex justify-between items-center">
              <p className="font-mono font-bold text-lg">
                {order.total.toLocaleString()} EGP
              </p>
              <Link
                to={`/admin/orders/${order.id}`}
                className="btn-primary !py-2 !px-4 text-xs"
              >
                التفاصيل
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

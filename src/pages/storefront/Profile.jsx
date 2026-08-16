import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../features/auth/AuthContext';
import { useFetch } from '../../hooks/useFetch';
import StatusBadge from '../../components/common/StatusBadge';

export default function Profile() {
  const { user, logout } = useAuth();
  const { data: orders } = useFetch('orders');
  const { data: customRequests } = useFetch('customRequests');

  if (!user) {
    return (
      <div className="text-center py-24">
        <h2 className="text-2xl mb-4">يرجى تسجيل الدخول لعرض الملف الشخصي</h2>
        <Link to="/login" className="btn-primary inline-block">
          تسجيل الدخول
        </Link>
      </div>
    );
  }

  const myOrders = orders?.filter((o) => o.customer.phone === user.phone) || [];
  const myRequests =
    customRequests?.filter((r) => r.customer.phone === user.phone) || [];

  return (
    <div className="max-w-5xl mx-auto py-8 md:py-12 space-y-8 animate-fadeIn">
      {/* Profile Header Card */}
      <div className="card p-0 overflow-hidden">
        <div className="h-32 md:h-40 bg-gradient-to-l from-accent/30 via-accent/10 to-accent-alt/20 relative">
          <button
            onClick={logout}
            className="absolute top-4 left-4 btn-ghost !py-2 !px-3 text-xs !text-danger !border-danger/30 hover:!bg-danger/10"
          >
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
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
            خروج
          </button>
        </div>
        <div className="px-6 md:px-8 pb-6 -mt-12 md:-mt-16 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div className="flex items-end gap-4">
            <div className="relative z-10 w-28 h-28 md:w-36 md:h-36 rounded-2xl bg-accent text-white flex items-center justify-center text-5xl md:text-6xl font-black border-8 border-surface shadow-glow leading-none">
              {user.name.charAt(0)}
            </div>
            <div className="pb-2 md:pb-4">
              <h1 className="text-2xl md:text-3xl font-black">{user.name}</h1>
              <p
                className="text-text-muted text-sm md:text-base font-mono"
                dir="ltr"
              >
                {user.phone}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 md:gap-6">
        <div className="card flex items-center gap-4">
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-accent/10 text-accent flex items-center justify-center flex-shrink-0">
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
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-black">{myOrders.length}</p>
            <p className="text-text-muted text-xs md:text-sm font-medium">
              طلبات شراء
            </p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-accent-alt/10 text-accent-alt flex items-center justify-center flex-shrink-0">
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
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
              />
            </svg>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-black">
              {myRequests.length}
            </p>
            <p className="text-text-muted text-xs md:text-sm font-medium">
              طلبات تخصيص
            </p>
          </div>
        </div>
      </div>

      {/* Orders List */}
      <div>
        <h2 className="text-xl md:text-2xl font-bold mb-4">طلباتي الأخيرة</h2>
        {myOrders.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-text-muted mb-4">لا توجد لديك طلبات سابقة.</p>
            <Link to="/products" className="btn-primary inline-block">
              ابدأ التسوق الآن
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {myOrders.map((order) => (
              <div
                key={order.id}
                className="card flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 hover:border-accent/50 transition-all duration-200"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-surface-2 flex items-center justify-center text-accent">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="font-mono font-bold text-accent" dir="ltr">
                      {order.id}
                    </p>
                    <p className="text-text-muted text-sm">
                      {order.date} - {order.items[0]?.name || 'منتج'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 self-end sm:self-auto">
                  <StatusBadge status={order.orderStatus} />
                  <Link
                    to={`/track-order?id=${order.id}`}
                    state={{ fromProfile: true }}
                    className="btn-ghost !py-2 !px-3 text-xs"
                  >
                    تتبع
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
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Custom Requests List */}
      <div>
        <h2 className="text-xl md:text-2xl font-bold mb-4">
          طلبات الطباعة الخاصة
        </h2>
        {myRequests.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-text-muted mb-4">لم تقدم أي طلبات تخصيص بعد.</p>
            <Link to="/custom-request" className="btn-secondary inline-block">
              اطلب طباعة خاصة
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {myRequests.map((req) => (
              <div
                key={req.id}
                className="card flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 hover:border-accent/50 transition-all duration-200"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-surface-2 flex items-center justify-center text-accent-alt">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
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
                  </div>
                  <div>
                    <p className="font-bold text-text-primary">{req.title}</p>
                    <p className="text-text-muted text-sm font-mono" dir="ltr">
                      {req.id}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 self-end sm:self-auto">
                  <StatusBadge status={req.status} />
                  <Link
                    to={`/track-custom-request?id=${req.id}`}
                    state={{ fromProfile: true }}
                    className="btn-ghost !py-2 !px-3 text-xs"
                  >
                    تتبع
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
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

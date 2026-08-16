import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { useAuth } from '../../features/auth/AuthContext';
import StatusBadge from '../../components/common/StatusBadge';

const milestones = [
  { key: 'CONFIRMED', label: 'تم تأكيد الطلب' },
  { key: 'PROCESSING', label: 'قيد التصنيع' },
  { key: 'SHIPPED', label: 'تم الشحن' },
  { key: 'DELIVERED', label: 'تم التسليم' },
];

export default function OrderTracking() {
  const { data: orders, loading } = useFetch('orders');
  const { user } = useAuth();
  const location = useLocation();

  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState('');
  const [trackedOrder, setTrackedOrder] = useState(null);

  const [orderId, setOrderId] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const idFromUrl = params.get('id');
    const state = location.state;

    // Case 1: Coming directly from Checkout Confirmation (Guest)
    if (state?.orderId) {
      setTrackedOrder({
        id: state.orderId,
        orderStatus: 'PENDING_CONFIRMATION', // Default status for new orders
        items: state.items || [],
      });
      setUnlocked(true);
      return;
    }

    // Case 2: Coming from Profile (Logged in user) or direct URL
    if (idFromUrl && orders) {
      const found = orders.find((o) => o.id === idFromUrl);
      if (found) {
        // If logged in, verify ownership automatically
        if (user && found.customer.phone === user.phone) {
          setTrackedOrder(found);
          setUnlocked(true);
        } else if (!user) {
          // If guest, pre-fill ID but require phone verification
          setOrderId(idFromUrl);
        }
      }
    }
  }, [location, orders, user]);

  const handleUnlock = (e) => {
    e.preventDefault();
    setError('');
    if (!orders) return setError('جاري تحميل البيانات.');

    const found = orders.find(
      (o) =>
        o.id.toUpperCase() === orderId.trim().toUpperCase() &&
        o.customer.phone === phone.trim(),
    );

    if (found) {
      setTrackedOrder(found);
      setUnlocked(true);
    } else {
      setError('رقم الطلب أو رقم الهاتف غير صحيح. يرجى التحقق.');
    }
  };

  if (!unlocked) {
    return (
      <div className="max-w-md mx-auto py-12 text-center">
        <div className="bg-surface p-8 rounded-xl border border-border">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-16 w-16 mx-auto text-accent mb-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
          <h1 className="text-2xl font-bold mb-2">تتبع طلبك</h1>
          <p className="text-text-muted mb-6">
            {orderId
              ? 'تم العثور على الطلب، يرجى إدخال رقم هاتفك للتحقق من الملكية.'
              : 'أدخل رقم الطلب ورقم الهاتف لعرض الحالة.'}
          </p>

          <form onSubmit={handleUnlock} className="space-y-4">
            <input
              type="text"
              required
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              className="input-field text-center"
              placeholder="رقم الطلب (مثال: ZB-1024)"
              readOnly={!!orderId} // Lock if pre-filled from URL
            />
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="input-field font-mono text-center"
              dir="ltr"
              placeholder="رقم الهاتف (01XXXXXXXXX)"
            />
            {error && <p className="text-danger text-sm">{error}</p>}
            <button type="submit" className="btn-primary w-full">
              عرض الحالة
            </button>
          </form>
        </div>
      </div>
    );
  }

  const currentStatus = trackedOrder.orderStatus;
  const currentMilestoneIndex = milestones.findIndex(
    (m) => m.key === currentStatus,
  );

  return (
    <div className="max-w-2xl mx-auto py-12 text-center">
      <div className="flex justify-between items-center mb-8">
        <Link to="/" className="btn-ghost absolute top-0 right-0">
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
          رجوع
        </Link>
        <h1 className="text-3xl font-bold">حالة الطلب</h1>
        <div className="w-16"></div>
      </div>

      <p className="text-text-muted mb-12">
        رقم الطلب:{' '}
        <span className="font-mono text-accent" dir="ltr">
          {trackedOrder.id}
        </span>
      </p>

      <div className="relative flex justify-between items-center mb-12">
        <div className="absolute top-1/2 end-0 w-full h-1 bg-surface -translate-y-1/2 z-0"></div>
        <div
          className="absolute top-1/2 end-0 h-1 bg-accent -translate-y-1/2 z-10 transition-all duration-500"
          style={{
            width: `${(currentMilestoneIndex / (milestones.length - 1)) * 100}%`,
          }}
        ></div>

        {milestones.map((milestone, idx) => (
          <div
            key={idx}
            className="relative z-20 flex flex-col items-center gap-2 w-1/4"
          >
            <div
              className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${idx <= currentMilestoneIndex ? 'bg-accent border-accent' : 'bg-surface border-border'}`}
            >
              {idx <= currentMilestoneIndex && (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 text-white"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </div>
            <span
              className={`text-xs ${idx <= currentMilestoneIndex ? 'text-text-primary' : 'text-text-muted'}`}
            >
              {milestone.label}
            </span>
          </div>
        ))}
      </div>

      <div className="bg-surface border border-border rounded-xl p-6 flex flex-col items-center gap-3">
        <div className="flex items-center gap-3">
          <span className="text-text-muted">الحالة الحالية:</span>
          <StatusBadge status={currentStatus} />
        </div>
        <p className="text-text-muted text-sm max-w-md">
          يرجى الملاحظة: يتم تأكيد الدفع بشكل منفصل عبر التواصل المباشر.
        </p>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { useAuth } from '../../features/auth/AuthContext';
import StatusBadge from '../../components/common/StatusBadge';

export default function CustomRequestStatus() {
  const { data: requests, loading } = useFetch('customRequests');
  const { user } = useAuth();
  const location = useLocation();

  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState('');
  const [trackedReq, setTrackedReq] = useState(null);
  const [actionMsg, setActionMsg] = useState('');

  const [reqId, setReqId] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const idFromUrl = params.get('id');
    const state = location.state;

    // Case 1: Coming from Custom Request Form (Guest)
    if (state?.reqId) {
      setTrackedReq({
        id: state.reqId,
        title: state.title,
        status: 'SUBMITTED',
        quoteAmount: 0,
        quoteNotes: '',
        description: 'طلبك قيد المراجعة من قبل الفريق.',
      });
      setUnlocked(true);
      return;
    }

    // Case 2: URL param or logged-in user
    if (idFromUrl && requests) {
      const found = requests.find((r) => r.id === idFromUrl);
      if (found) {
        if (user && found.customer.phone === user.phone) {
          setTrackedReq(found);
          setUnlocked(true);
        } else if (!user) {
          setReqId(idFromUrl);
        }
      }
    }
  }, [location, requests, user]);

  const handleUnlock = (e) => {
    e.preventDefault();
    setError('');
    if (!requests) return setError('جاري تحميل البيانات.');

    const found = requests.find(
      (r) =>
        r.id.toUpperCase() === reqId.trim().toUpperCase() &&
        r.customer.phone === phone.trim(),
    );

    if (found) {
      setTrackedReq(found);
      setUnlocked(true);
    } else {
      setError('رقم الطلب أو رقم الهاتف غير صحيح.');
    }
  };

  const handleCustomerAction = (action) => {
    if (action === 'APPROVE') {
      setTrackedReq({ ...trackedReq, status: 'CUSTOMER_APPROVED' });
      setActionMsg(
        'تم تسجيل موافقتك! سيقوم فريقنا بإنشاء الطلب الرسمي والتواصل معك لتأكيد الدفع.',
      );
    } else if (action === 'DECLINE') {
      setTrackedReq({ ...trackedReq, status: 'REJECTED' });
      setActionMsg(
        'تم تسجيل رفضك للتسعيرة. إذا كان لديك استفسار، يرجى التواصل معنا.',
      );
    }
    setTimeout(() => setActionMsg(''), 5000);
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
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
            />
          </svg>
          <h1 className="text-2xl font-bold mb-2">تتبع طلب الطباعة الخاصة</h1>
          <p className="text-text-muted mb-6">
            {reqId
              ? 'تم العثور على الطلب، يرجى إدخال رقم هاتفك للتحقق.'
              : 'أدخل رقم طلبك ورقم هاتفك لمعرفة الحالة.'}
          </p>

          <form onSubmit={handleUnlock} className="space-y-4">
            <input
              type="text"
              required
              value={reqId}
              onChange={(e) => setReqId(e.target.value)}
              className="input-field text-center"
              placeholder="رقم الطلب (مثال: CR-201)"
              readOnly={!!reqId}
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
        <h1 className="text-3xl font-bold">حالة الطلب المخصص</h1>
        <div className="w-16"></div>
      </div>

      <p className="text-text-muted mb-8">
        رقم الطلب:{' '}
        <span className="font-mono text-accent" dir="ltr">
          {trackedReq.id}
        </span>
      </p>

      <div className="bg-surface border border-border rounded-xl p-6 flex flex-col items-center gap-3 mb-8">
        <h2 className="text-xl font-bold">{trackedReq.title}</h2>
        <p className="text-text-muted text-sm">{trackedReq.description}</p>
        <div className="mt-4 flex items-center gap-3">
          <span className="text-text-muted">الحالة الحالية:</span>
          <StatusBadge status={trackedReq.status} />
        </div>
      </div>

      {trackedReq.status === 'QUOTED' && (
        <div className="bg-accent/10 border border-accent/30 rounded-xl p-6 text-start mb-8">
          <h3 className="font-bold text-accent mb-4 text-lg">
            تم إرسال تسعيرة
          </h3>
          <div className="space-y-2 mb-6">
            <div className="flex justify-between">
              <span className="text-text-muted">المبلغ المطلوب:</span>
              <span className="font-bold font-mono">
                {trackedReq.quoteAmount?.toLocaleString() || 0} EGP
              </span>
            </div>
            {trackedReq.quoteNotes && (
              <div className="text-text-muted text-sm pt-2 border-t border-border mt-2">
                <span className="font-bold block mb-1 text-text-primary">
                  ملاحظات الإدارة:
                </span>
                {trackedReq.quoteNotes}
              </div>
            )}
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => handleCustomerAction('APPROVE')}
              className="btn-primary flex-1"
            >
              الموافقة والتسلسل
            </button>
            <button
              onClick={() => handleCustomerAction('DECLINE')}
              className="btn-secondary flex-1 !text-danger !border-danger/30 hover:!bg-danger/10"
            >
              رفض التسعيرة
            </button>
          </div>
        </div>
      )}

      {trackedReq.status === 'NEEDS_INFORMATION' && (
        <div className="bg-warning/10 border border-warning/30 rounded-xl p-6 text-start mb-8">
          <h3 className="font-bold text-warning mb-2">
            يحتاج الفريق إلى توضيح
          </h3>
          <p className="text-text-primary text-sm">
            يرجى التواصل معنا على الفور لتوضيح التفاصيل المتعلقة بطلبك حتى نتمكن
            من إكمال التقييم.
          </p>
        </div>
      )}

      {actionMsg && (
        <div className="bg-success/20 border border-success/50 text-success px-4 py-3 rounded-lg">
          {actionMsg}
        </div>
      )}
    </div>
  );
}

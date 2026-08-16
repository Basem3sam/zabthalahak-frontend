import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import StatusBadge from '../../components/common/StatusBadge';
import { customRequestTransitions } from '../../utils/statusMappings';

export default function CustomRequestDetail() {
  const { id } = useParams();
  const { data: requests, loading } = useFetch('customRequests');
  const [status, setStatus] = useState('SUBMITTED');
  const [flash, setFlash] = useState('');
  const [showQuotePanel, setShowQuotePanel] = useState(false);
  const [quoteAmount, setQuoteAmount] = useState(0);
  const [quoteNotes, setQuoteNotes] = useState('');

  useEffect(() => {
    if (requests) {
      const req = requests.find((r) => r.id === id);
      if (req) {
        setStatus(req.status);
        setQuoteAmount(req.quoteAmount || 0);
        setQuoteNotes(req.quoteNotes || '');
      }
    }
  }, [requests, id]);

  if (loading) return <p className="text-text-muted">جاري التحميل...</p>;
  const req = requests?.find((r) => r.id === id);
  if (!req) return <p>الطلب غير موجود</p>;

  const updateStatus = (newStatus, label) => {
    setStatus(newStatus);
    setFlash(`تم تحديث الحالة إلى: ${label}`);
    setTimeout(() => setFlash(''), 3000);
  };

  const handleSendQuote = (e) => {
    e.preventDefault();
    if (!quoteAmount || quoteAmount <= 0) return alert('يرجى إدخال سعر صحيح');
    updateStatus('QUOTED', 'تم التسعير');
    setShowQuotePanel(false);
    alert(`تم إرسال التسعيرة بمبلغ ${quoteAmount} EGP للعميل (وهمياً)`);
  };

  return (
    <div className="space-y-8">
      <Link to="/admin/custom-requests" className="btn-ghost w-fit">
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
        العودة للطلبات المخصصة
      </Link>

      {flash && (
        <div className="bg-success/20 border border-success/50 text-success px-4 py-3 rounded-xl">
          {flash}
        </div>
      )}

      <div className="card flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black mb-1">{req.title}</h1>
          <p className="text-text-muted text-sm">
            العميل: {req.customer.name} | {req.id}
          </p>
        </div>
        <StatusBadge status={status} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 card">
          <h2 className="text-xl font-bold mb-4">تفاصيل الطلب</h2>
          <div className="space-y-4 text-text-primary">
            <p>
              <span className="text-text-muted">الوصف:</span> {req.description}
            </p>
            <p>
              <span className="text-text-muted">الكمية:</span> {req.quantity}{' '}
              قطع
            </p>
            <p>
              <span className="text-text-muted">المادة:</span> {req.material}
            </p>
            <div className="mt-4 p-4 bg-surface-2 rounded-xl flex items-center gap-4 border border-border">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-accent"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span className="text-accent font-medium">
                reference_image.jpg
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="card">
            <h2 className="text-lg font-bold mb-4">إجراءات الطلب</h2>
            <div className="flex flex-col gap-2">
              {(customRequestTransitions[status] || []).map((action) => (
                <button
                  key={action.to}
                  onClick={() =>
                    action.to === 'QUOTED'
                      ? setShowQuotePanel(true)
                      : updateStatus(action.to, action.label)
                  }
                  className={`w-full py-2.5 rounded-xl transition-colors font-bold text-sm ${
                    action.type === 'danger'
                      ? 'bg-danger/10 text-danger hover:bg-danger/20'
                      : action.type === 'success'
                        ? 'bg-success/10 text-success hover:bg-success/20'
                        : action.type === 'warning'
                          ? 'bg-warning/10 text-warning hover:bg-warning/20'
                          : 'bg-accent/10 text-accent hover:bg-accent/20'
                  }`}
                >
                  {action.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {showQuotePanel && (
        <div className="card border-accent">
          <h2 className="text-xl font-bold mb-4 text-accent">
            إرسال تسعيرة للعميل
          </h2>
          <form onSubmit={handleSendQuote} className="space-y-4">
            <div>
              <label className="block text-text-muted mb-2">
                المبلغ المطلوب (EGP) *
              </label>
              <input
                type="number"
                required
                min="1"
                value={quoteAmount}
                onChange={(e) => setQuoteAmount(e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-text-muted mb-2">
                ملاحظات التسعيرة
              </label>
              <textarea
                rows="3"
                value={quoteNotes}
                onChange={(e) => setQuoteNotes(e.target.value)}
                className="input-field"
                placeholder="تفاصيل السعر، المواد المستخدمة، مدة التنفيذ..."
              ></textarea>
            </div>
            <div className="flex gap-2">
              <button type="submit" className="btn-primary">
                تأكيد وإرسال التسعيرة
              </button>
              <button
                type="button"
                onClick={() => setShowQuotePanel(false)}
                className="btn-secondary"
              >
                إلغاء
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

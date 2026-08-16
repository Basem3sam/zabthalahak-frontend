import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function CustomRequestConfirmation() {
  const location = useLocation();
  const { reqId, title, customerName, customerPhone } = location.state || {};

  if (!reqId) {
    return (
      <div className="text-center py-24">
        <Link to="/custom-request" className="btn-primary">
          تقديم طلب جديد
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-12 text-center">
      <div className="mb-8 flex justify-center">
        <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-12 w-12 text-success"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
      </div>

      <h1 className="text-3xl font-bold mb-2">تم استلام طلبك بنجاح!</h1>
      <p className="text-text-muted mb-8">
        شكراً لك {customerName}، سيقوم فريقنا بمراجعة طلبك والتواصل معك قريباً.
      </p>

      <div className="bg-surface border border-border rounded-xl p-6 mb-8 text-start">
        <div className="flex justify-between items-center mb-4 pb-4 border-b border-border">
          <span className="text-text-muted">رقم الطلب المرجعي:</span>
          <span className="font-mono font-bold text-accent" dir="ltr">
            {reqId}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-text-muted">عنوان الطلب:</span>
          <span className="font-bold">{title}</span>
        </div>
      </div>

      <div className="bg-accent/10 border border-accent/30 rounded-lg p-4 mb-8 flex items-start gap-4 text-start">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 text-accent flex-shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <div>
          <h3 className="font-bold text-accent">الخطوة التالية</h3>
          <p className="text-text-primary text-sm mt-1">
            سيتم مراجعة طلبك من قبل المهندس لؤي رائد. يمكنك استخدام الرقم
            المرجعي ورقم هاتفك لتتبع حالة الطلب في أي وقت.
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          to={`/track-custom-request?id=${reqId}`}
          state={{ reqId, title, customerPhone }}
          className="btn-primary"
        >
          تتبع حالة الطلب
        </Link>
        <Link to="/products" className="btn-secondary">
          متابعة التسوق
        </Link>
      </div>
    </div>
  );
}

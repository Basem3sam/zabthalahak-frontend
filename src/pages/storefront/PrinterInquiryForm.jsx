import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function PrinterInquiryForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Fixed: Added Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('تم إرسال استفسارك بنجاح، سيتم التواصل معك لتأكيد المتطلبات.');
    navigate('/printers');
  };

  return (
    <div className="max-w-3xl mx-auto py-8">
      <h1 className="text-3xl font-bold mb-2">استفسار طابعة مخصصة</h1>
      <p className="text-text-muted mb-8">
        يرجى تعبئة التفاصيل التالية ليقوم المهندس لؤي رائد بالتواصل معك لتأكيد
        المتطلبات.
      </p>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 bg-surface p-8 rounded-xl border border-black/10 dark:border-white/5"
      >
        <div>
          <label className="block text-text-muted mb-2">الاسم الكامل *</label>
          <input type="text" required className="input-field" />
        </div>
        <div>
          <label className="block text-text-muted mb-2">رقم الهاتف *</label>
          <input
            type="tel"
            required
            className="input-field ltr-content text-start"
            dir="ltr"
            placeholder="01XXXXXXXXX"
          />
        </div>
        <div>
          <label className="block text-text-muted mb-2">التكوين المطلوب</label>
          <textarea
            rows="4"
            className="input-field"
            placeholder="صف التكوين المطلوب (حجم الطباعة، نوع الفوهة، إلخ) إن كان مختلفاً عن المواصفات الأساسية..."
          ></textarea>
        </div>
        <div>
          <label className="block text-text-muted mb-2">ملاحظات إضافية</label>
          <input
            type="text"
            className="input-field"
            placeholder="أي تفاصيل أخرى تريد إضافتها"
          />
        </div>
        <button type="submit" className="btn-primary w-full text-lg">
          إرسال طلب الاستفسار
        </button>
      </form>
    </div>
  );
}

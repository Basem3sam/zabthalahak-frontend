import React from 'react';

export default function Settings() {
  // Fixed: Added Submit Handler
  const handleSave = (e) => {
    e.preventDefault();
    alert('تم حفظ الإعدادات بنجاح (وهمياً)');
  };

  return (
    <div className="max-w-4xl mx-auto py-8 md:py-12 space-y-8">
      <h1 className="text-3xl font-bold mb-8">إعدادات النظام</h1>

      <form onSubmit={handleSave} className="space-y-8">
        <div className="card">
          <h2 className="text-xl font-bold mb-4">إعدادات المتجر</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-text-muted mb-2">
                رقم هاتف التواصل (للعملاء)
              </label>
              <input
                type="text"
                defaultValue="01012345678"
                className="input-field ltr-content text-start"
                dir="ltr"
              />
            </div>
            <div>
              <label className="block text-text-muted mb-2">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                defaultValue="info@zabthalahak.com"
                className="input-field ltr-content text-start"
                dir="ltr"
              />
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold mb-4">
            القوائم القابلة للتهيئة (FR-11.2)
          </h2>
          <div className="space-y-6">
            <div>
              <label className="block text-text-muted mb-2">
                المواد المتاحة للطباعة
              </label>
              <input
                type="text"
                defaultValue="PLA, ABS, PETG, TPU"
                className="input-field"
              />
              <p className="text-text-muted text-xs mt-1">
                افصل بين الخيارات بفاصلة.
              </p>
            </div>
            <div>
              <label className="block text-text-muted mb-2">
                الألوان المتاحة
              </label>
              <input
                type="text"
                defaultValue="أحمر, أزرق, أسود, أبيض"
                className="input-field"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button type="submit" className="btn-primary">
            حفظ الإعدادات
          </button>
        </div>
      </form>
    </div>
  );
}

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function CustomRequestForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    title: '',
    description: '',
    quantity: 1,
    material: 'PLA',
    color: '',
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const mockReqId = `CR-${Math.floor(100 + Math.random() * 900)}`;
    navigate('/custom-request-confirmation', {
      state: {
        reqId: mockReqId,
        title: formData.title,
        customerName: formData.name,
        customerPhone: formData.phone,
      },
    });
  };

  return (
    <div className="max-w-3xl mx-auto py-8">
      <h1 className="text-3xl font-bold mb-2">طلب طباعة خاصة</h1>
      <p className="text-text-muted mb-8">
        صف فكرتك بأكبر تفصيل ممكن لنساعدك في تحقيقها.
      </p>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 bg-surface p-8 rounded-xl border border-border"
      >
        {/* Fix: Collect Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-text-muted mb-2">الاسم الكامل *</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-text-muted mb-2">رقم الهاتف *</label>
            <input
              type="tel"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              className="input-field font-mono text-start"
              dir="ltr"
              placeholder="01XXXXXXXXX"
            />
          </div>
        </div>

        <div>
          <label className="block text-text-muted mb-2">عنوان الطلب *</label>
          <input
            type="text"
            name="title"
            required
            value={formData.title}
            onChange={handleChange}
            className="input-field"
          />
        </div>
        <div>
          <label className="block text-text-muted mb-2">الوصف التفصيلي *</label>
          <textarea
            name="description"
            required
            rows="4"
            value={formData.description}
            onChange={handleChange}
            className="input-field"
            placeholder="صف الشكل، الحجم، والاستخدام..."
          ></textarea>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-text-muted mb-2">الكمية *</label>
            <input
              type="number"
              name="quantity"
              min="1"
              value={formData.quantity}
              onChange={handleChange}
              className="input-field font-mono text-start"
              dir="ltr"
            />
          </div>
          <div>
            <label className="block text-text-muted mb-2">المادة</label>
            <select
              name="material"
              value={formData.material}
              onChange={handleChange}
              className="input-field"
            >
              <option>PLA</option>
              <option>ABS</option>
              <option>PETG</option>
            </select>
          </div>
          <div>
            <label className="block text-text-muted mb-2">اللون</label>
            <input
              type="text"
              name="color"
              value={formData.color}
              onChange={handleChange}
              className="input-field"
            />
          </div>
        </div>
        <div>
          <label className="block text-text-muted mb-2">
            ملف 3D (STL, OBJ)
          </label>
          <input
            type="file"
            accept=".stl,.obj,.3mf"
            className="w-full text-sm text-text-muted file:me-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-accent/20 file:text-accent hover:file:bg-accent/30"
          />
        </div>
        <button type="submit" className="btn-primary w-full text-lg">
          إرسال الطلب للتقييم
        </button>
      </form>
    </div>
  );
}

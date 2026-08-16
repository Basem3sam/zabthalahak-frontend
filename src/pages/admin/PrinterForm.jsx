import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';

export default function PrinterForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: printers } = useFetch('printers');

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    purchaseMode: 'INQUIRY',
    description: '',
    buildVolume: '',
    technology: '',
    materials: '',
    nozzle: '',
    electronics: '',
    warranty: '',
  });

  useEffect(() => {
    if (id && printers) {
      const printer = printers.find((p) => p.id === id);
      if (printer) {
        setFormData({
          name: printer.name || '',
          price: printer.price || '',
          purchaseMode: printer.purchaseMode || 'INQUIRY',
          description: printer.description || '',
          buildVolume: printer.specs?.buildVolume || '',
          technology: printer.specs?.technology || '',
          materials: printer.specs?.materials || '',
          nozzle: printer.specs?.nozzle || '',
          electronics: printer.specs?.electronics || '',
          warranty: printer.specs?.warranty || '',
        });
      }
    }
  }, [id, printers]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      id ? 'تم تحديث الطابعة بنجاح (وهمياً)' : 'تم حفظ الطابعة بنجاح (وهمياً)',
    );
    navigate('/admin/printers');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">
        {id ? 'تعديل طابعة' : 'إضافة طابعة جديدة'}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="card grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="block text-text-muted mb-2">اسم الطابعة *</label>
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
            <label className="block text-text-muted mb-2">السعر (ج.م) *</label>
            <input
              type="number"
              name="price"
              required
              value={formData.price}
              onChange={handleChange}
              className="input-field font-mono text-start"
              dir="ltr"
            />
          </div>
          <div>
            <label className="block text-text-muted mb-2">طريقة البيع *</label>
            <select
              name="purchaseMode"
              value={formData.purchaseMode}
              onChange={handleChange}
              className="input-field"
            >
              <option value="INQUIRY">عبر الاستفسار</option>
              <option value="DIRECT">شراء مباشر</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-text-muted mb-2">وصف مختصر</label>
            <textarea
              name="description"
              rows="3"
              value={formData.description}
              onChange={handleChange}
              className="input-field"
            ></textarea>
          </div>
        </div>

        <div className="card space-y-6">
          <h2 className="text-xl font-bold">المواصفات التقنية</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-text-muted mb-2">حجم الطباعة</label>
              <input
                type="text"
                name="buildVolume"
                value={formData.buildVolume}
                onChange={handleChange}
                className="input-field font-mono text-start"
                dir="ltr"
              />
            </div>
            <div>
              <label className="block text-text-muted mb-2">التقنية</label>
              <input
                type="text"
                name="technology"
                value={formData.technology}
                onChange={handleChange}
                className="input-field font-mono text-start"
                dir="ltr"
              />
            </div>
            <div>
              <label className="block text-text-muted mb-2">
                المواد المدعومة
              </label>
              <input
                type="text"
                name="materials"
                value={formData.materials}
                onChange={handleChange}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-text-muted mb-2">الفوهة</label>
              <input
                type="text"
                name="nozzle"
                value={formData.nozzle}
                onChange={handleChange}
                className="input-field font-mono text-start"
                dir="ltr"
              />
            </div>
            <div>
              <label className="block text-text-muted mb-2">الإلكترونيات</label>
              <input
                type="text"
                name="electronics"
                value={formData.electronics}
                onChange={handleChange}
                className="input-field font-mono text-start"
                dir="ltr"
              />
            </div>
            <div>
              <label className="block text-text-muted mb-2">الضمان</label>
              <input
                type="text"
                name="warranty"
                value={formData.warranty}
                onChange={handleChange}
                className="input-field"
              />
            </div>
          </div>
        </div>

        <div className="flex gap-4 justify-end">
          <button
            type="button"
            onClick={() => navigate('/admin/printers')}
            className="btn-secondary"
          >
            إلغاء
          </button>
          <button type="submit" className="btn-primary">
            {id ? 'حفظ التعديلات' : 'حفظ الطابعة'}
          </button>
        </div>
      </form>
    </div>
  );
}

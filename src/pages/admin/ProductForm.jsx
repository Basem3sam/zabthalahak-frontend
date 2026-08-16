import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: products } = useFetch('products');
  const { data: categories } = useFetch('categories'); // جلب التصنيفات

  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    price: '',
    description: '',
    fulfillmentType: 'READY_MADE',
    stock: '',
    productionTime: '',
    leadTime: '',
    category: '', // إضافة حقل التصنيف
  });

  // تحميل بيانات المنتج إذا كان في وضع التعديل
  useEffect(() => {
    if (id && products) {
      const product = products.find((p) => p.id === id);
      if (product) {
        setFormData({
          name: product.name || '',
          sku: product.sku || '',
          price: product.price || '',
          description: product.description || '',
          fulfillmentType: product.fulfillmentType || 'READY_MADE',
          stock: product.stock || '',
          productionTime: product.productionTime || '',
          leadTime: product.leadTime || '',
          category: product.category || '', // تعبئة التصنيف الحالي
        });
      }
    }
  }, [id, products]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // هنا سيتم إرسال البيانات للـ Backend لاحقاً
    alert(
      id ? 'تم تحديث المنتج بنجاح (وهمياً)' : 'تم حفظ المنتج بنجاح (وهمياً)',
    );
    navigate('/admin/products');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">
        {id ? 'تعديل منتج' : 'إضافة منتج جديد'}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* البيانات الأساسية + التصنيف */}
        <div className="card grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="block text-text-muted mb-2">اسم المنتج *</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="input-field"
            />
          </div>

          {/* قائمة التصنيفات المنسدلة */}
          <div>
            <label className="block text-text-muted mb-2">التصنيف *</label>
            <select
              name="category"
              required
              value={formData.category}
              onChange={handleChange}
              className="input-field"
            >
              <option value="" disabled>
                اختر تصنيفاً...
              </option>
              {categories?.map((cat) => (
                <option key={cat.id} value={cat.name}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-text-muted mb-2">SKU *</label>
            <input
              type="text"
              name="sku"
              required
              value={formData.sku}
              onChange={handleChange}
              className="input-field font-mono text-start"
              dir="ltr"
            />
          </div>
          <div>
            <label className="block text-text-muted mb-2">السعر (ج.م) *</label>
            <input
              type="number"
              name="price"
              min="0"
              required
              value={formData.price}
              onChange={handleChange}
              className="input-field font-mono text-start"
              dir="ltr"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-text-muted mb-2">الوصف</label>
            <textarea
              name="description"
              rows="4"
              value={formData.description}
              onChange={handleChange}
              className="input-field"
            ></textarea>
          </div>
        </div>

        {/* نوع التنفيذ والتوفر */}
        <div className="card space-y-6">
          <h2 className="text-xl font-bold">نوع التنفيذ والتوفر</h2>
          <div>
            <label className="block text-text-muted mb-2">نوع التنفيذ *</label>
            <select
              name="fulfillmentType"
              value={formData.fulfillmentType}
              onChange={handleChange}
              className="input-field"
            >
              <option value="READY_MADE">منتج جاهز (يتطلب مخزون)</option>
              <option value="MADE_TO_ORDER">تصنيع عند الطلب</option>
              <option value="CUSTOM_BUILD">تصنيع خاص</option>
            </select>
          </div>

          {formData.fulfillmentType === 'READY_MADE' && (
            <div>
              <label className="block text-text-muted mb-2">
                كمية المخزون *
              </label>
              <input
                type="number"
                name="stock"
                min="0"
                required
                value={formData.stock}
                onChange={handleChange}
                className="input-field font-mono text-start"
                dir="ltr"
              />
            </div>
          )}
          {formData.fulfillmentType === 'MADE_TO_ORDER' && (
            <div>
              <label className="block text-text-muted mb-2">
                وقت التصنيع *
              </label>
              <input
                type="text"
                name="productionTime"
                required
                value={formData.productionTime}
                onChange={handleChange}
                className="input-field"
                placeholder="مثال: 3 أيام عمل"
              />
            </div>
          )}
          {formData.fulfillmentType === 'CUSTOM_BUILD' && (
            <div>
              <label className="block text-text-muted mb-2">
                وقت التسليم المتوقع *
              </label>
              <input
                type="text"
                name="leadTime"
                required
                value={formData.leadTime}
                onChange={handleChange}
                className="input-field"
                placeholder="مثال: 14 يوم عمل"
              />
            </div>
          )}
        </div>

        <div className="flex gap-4 justify-end">
          <button
            type="button"
            onClick={() => navigate('/admin/products')}
            className="btn-secondary"
          >
            إلغاء
          </button>
          <button type="submit" className="btn-primary">
            {id ? 'حفظ التعديلات' : 'حفظ المنتج'}
          </button>
        </div>
      </form>
    </div>
  );
}

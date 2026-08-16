import React, { useState } from 'react';
import { useFetch } from '../../hooks/useFetch';

export default function CategoriesList() {
  const { data: categories, loading } = useFetch('categories');
  const [showForm, setShowForm] = useState(false);
  const [newCat, setNewCat] = useState('');
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newCat) return;
    alert(`تمت إضافة التصنيف: ${newCat} (وهمياً)`);
    setNewCat('');
    setShowForm(false);
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    if (!editName) return;
    alert(`تم تحديث التصنيف إلى: ${editName} (وهمياً)`);
    setEditId(null);
    setEditName('');
  };

  if (loading) return <p className="text-text-muted">جاري التحميل...</p>;

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">إدارة التصنيفات</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          + إضافة تصنيف
        </button>
      </div>

      {/* Fix: Functional Add Form */}
      {showForm && (
        <form onSubmit={handleAdd} className="card mb-8 flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-text-muted mb-2">
              اسم التصنيف الجديد
            </label>
            <input
              type="text"
              required
              value={newCat}
              onChange={(e) => setNewCat(e.target.value)}
              className="input-field"
            />
          </div>
          <button type="submit" className="btn-primary">
            حفظ
          </button>
          <button
            type="button"
            onClick={() => setShowForm(false)}
            className="btn-secondary"
          >
            إلغاء
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories?.map((cat) => (
          <div key={cat.id} className="card flex justify-between items-center">
            {/* Fix: Functional Edit Form */}
            {editId === cat.id ? (
              <form onSubmit={handleUpdate} className="flex gap-2 flex-1">
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="input-field !py-2"
                  autoFocus
                />
                <button
                  type="submit"
                  className="btn-primary !py-2 !px-4 text-xs"
                >
                  حفظ
                </button>
                <button
                  type="button"
                  onClick={() => setEditId(null)}
                  className="btn-secondary !py-2 !px-4 text-xs"
                >
                  إلغاء
                </button>
              </form>
            ) : (
              <>
                <div>
                  <h3 className="font-bold text-lg">{cat.name}</h3>
                  <p className="text-text-muted text-sm">
                    {cat.productCount} منتجات
                  </p>
                </div>
                <button
                  onClick={() => {
                    setEditId(cat.id);
                    setEditName(cat.name);
                  }}
                  className="btn-ghost !py-2 !px-3 text-xs"
                >
                  تعديل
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
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

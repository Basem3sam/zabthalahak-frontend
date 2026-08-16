import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import ProductCard from '../../components/storefront/ProductCard';

export default function ProductsList() {
  const { data: products, loading } = useFetch('products');
  const [search, setSearch] = useState('');
  const [activeCat, setActiveCat] = useState('الكل');

  // Extract unique categories
  const categories = [
    'الكل',
    ...new Set(products?.map((p) => p.category).filter(Boolean) || []),
  ];

  const filteredProducts = products?.filter((p) => {
    const matchesCat = activeCat === 'الكل' || p.category === activeCat;
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase()) ||
      (p.tags &&
        p.tags.some((tag) => tag.toLowerCase().includes(search.toLowerCase())));
    return matchesCat && matchesSearch;
  });

  return (
    <div>
      <Link to="/" className="btn-ghost mb-8">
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
        العودة للرئيسية
      </Link>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold">كل المنتجات</h1>
        <input
          type="text"
          placeholder="ابحث باسم المنتج، الرمز (SKU)، أو الكلمة المفتاحية..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input-field w-full md:w-96 text-start"
        />
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCat(cat)}
            className={`px-4 py-2 text-sm rounded-lg transition ${
              activeCat === cat
                ? 'bg-accent text-white'
                : 'bg-surface border border-black/10 dark:border-white/5 text-text-muted hover:text-accent'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-text-muted">جاري التحميل...</p>
      ) : filteredProducts?.length === 0 ? (
        <div className="text-center py-16 text-text-muted">
          <p className="mb-4">لا توجد منتجات تطابق بحثك.</p>
          <Link to="/custom-request" className="text-accent hover:underline">
            هل تريد طلب طباعة خاصة؟
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts?.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}

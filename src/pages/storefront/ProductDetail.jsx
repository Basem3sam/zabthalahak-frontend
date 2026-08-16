import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { useCart } from '../../features/cart/CartContext';
import StatusBadge from '../../components/common/StatusBadge';

export default function ProductDetail() {
  const { id } = useParams();
  const { data: products, loading } = useFetch('products');
  const { addToCart } = useCart();

  if (loading) return <p className="text-text-muted">جاري التحميل...</p>;
  const product = products?.find((p) => p.id === id);

  if (!product) return <p className="text-text-muted">المنتج غير موجود.</p>;

  return (
    <div>
      {/* Back Button */}
      <Link to="/products" className="btn-ghost mb-8">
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
        العودة للمنتجات
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Image */}
        <div className="bg-surface rounded-2xl h-72 sm:h-96 flex items-center justify-center border border-border text-text-muted">
          صورة المنتج
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <h1 className="text-3xl md:text-4xl font-black mb-3">
            {product.name}
          </h1>
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="text-accent font-mono text-2xl font-black">
              {product.price.toLocaleString()} EGP
            </span>
            <StatusBadge
              status={
                product.fulfillmentType === 'READY_MADE'
                  ? 'DELIVERED'
                  : 'PROCESSING'
              }
            />
          </div>
          <p className="text-text-muted leading-relaxed mb-6 text-base md:text-lg">
            {product.description}
          </p>

          <div className="bg-surface rounded-xl p-4 mb-8 font-mono text-sm border border-border">
            <div className="flex justify-between py-2 border-b border-border">
              <span className="text-text-muted">الرمز التعريفي (SKU):</span>
              <span className="ltr-content font-bold">{product.sku}</span>
            </div>
          </div>

          {/* Full width button on mobile, auto on desktop */}
          <button
            onClick={() => addToCart(product)}
            className="btn-primary text-lg mt-auto"
          >
            إضافة إلى السلة
          </button>
        </div>
      </div>
    </div>
  );
}

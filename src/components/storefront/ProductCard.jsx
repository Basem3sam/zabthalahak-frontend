import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <Link
      to={`/product/${product.id}`}
      className="card card-hover group p-0 overflow-hidden flex flex-col"
    >
      {/* Image Area */}
      <div className="relative h-64 bg-surface-2 flex items-center justify-center text-text-muted overflow-hidden">
        {/* Abstract Background Shape */}
        <div className="absolute inset-0 bg-gradient-to-br from-surface-2 to-transparent opacity-50"></div>
        <span className="relative text-8xl font-black tracking-tighter opacity-10 group-hover:opacity-20 group-hover:scale-110 transition-all duration-700 ease-out">
          {product.name.charAt(0)}
        </span>

        {/* Badge */}
        <div className="absolute top-4 end-4">
          {product.fulfillmentType === 'READY_MADE' ? (
            <span className="px-3 py-1.5 rounded-full bg-surface/80 backdrop-blur-md border border-success/20 text-success text-xs font-bold shadow-sm">
              جاهز للشحن
            </span>
          ) : (
            <span className="px-3 py-1.5 rounded-full bg-surface/80 backdrop-blur-md border border-accent-alt/20 text-accent-alt text-xs font-bold shadow-sm">
              حسب الطلب
            </span>
          )}
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-extrabold text-xl mb-2 group-hover:text-accent transition-colors duration-300">
          {product.name}
        </h3>
        <p className="text-text-muted text-sm mb-6 line-clamp-2 flex-1 leading-relaxed">
          {product.description}
        </p>

        <div className="flex justify-between items-center mt-auto pt-6 border-t border-border">
          <div className="flex flex-col">
            <span className="text-text-muted text-[10px] font-medium uppercase tracking-wider">
              السعر يبدأ من
            </span>
            <span className="text-accent font-mono font-black text-2xl">
              {product.price.toLocaleString()} EGP
            </span>
          </div>
          <div className="w-12 h-12 rounded-full bg-surface-2 border border-border flex items-center justify-center text-text-muted group-hover:bg-accent group-hover:border-accent group-hover:text-white transition-all duration-300 transform group-hover:scale-110">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}

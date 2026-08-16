import React from 'react';
import { Link } from 'react-router-dom';
import PrintLine from '../../components/common/PrintLine';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center">
      <h1 className="text-8xl md:text-9xl font-black text-accent mb-4">404</h1>
      <h2 className="text-2xl md:text-3xl font-extrabold mb-2">
        الصفحة غير موجودة
      </h2>
      <p className="text-text-muted mb-8 max-w-md">
        يبدو أنك اتبعت رابطاً مكسوراً أو أن الصفحة قد تم نقلها. لا تقلق، يمكنك
        العودة إلى المسار الصحيح.
      </p>
      <div className="w-32 mb-8">
        <PrintLine />
      </div>
      <Link to="/" className="btn-primary text-lg px-8 py-4">
        العودة للرئيسية
      </Link>
    </div>
  );
}

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // يقوم بإجبار المتصفح على الصعود لأعلى الصفحة عند تغير المسار
    // استخدمنا behavior: 'auto' لتكون القفزة فورية وليست بطيئة
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  return null; // هذا المكون لا يعرض أي شيء بصرياً على الشاشة
}

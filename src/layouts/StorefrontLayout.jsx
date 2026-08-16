import React, { useState, useEffect, useRef } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import PrintLine from '../components/common/PrintLine';
import { useTheme } from '../features/theme/ThemeContext';
import { useAuth } from '../features/auth/AuthContext';
import { useCart } from '../features/cart/CartContext';

export default function StorefrontLayout() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const { items, toast } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isBumping, setIsBumping] = useState(false);
  const location = useLocation();
  const prevCount = useRef(0);

  const cartCount = items.reduce((acc, item) => acc + item.qty, 0);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'auto';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (cartCount > prevCount.current) {
      setIsBumping(true);
      const timer = setTimeout(() => setIsBumping(false), 400);
      prevCount.current = cartCount;
      return () => clearTimeout(timer);
    }
    prevCount.current = cartCount;
  }, [cartCount]);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { to: '/', label: 'الرئيسية' },
    { to: '/products', label: 'المنتجات' },
    { to: '/printers', label: 'الطابعات' },
    { to: '/custom-request', label: 'طلب خاص' },
    { to: '/about', label: 'من نحن' },
  ];

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden flex flex-col relative">
      {/* Ambient Background Lights (Floating) */}
      <div className="fixed top-0 right-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[150px] pointer-events-none -z-10 animate-float"></div>
      <div
        className="fixed top-0 left-0 w-[400px] h-[400px] bg-accent-alt/5 rounded-full blur-[120px] pointer-events-none -z-10 animate-float"
        style={{ animationDelay: '2s' }}
      ></div>

      <header className="sticky top-0 z-50 backdrop-blur-xl bg-bg/70 border-b border-border/50 transition-colors duration-300">
        <nav className="container mx-auto px-4 md:px-8 h-20 flex justify-between items-center">
          <div className="flex items-center gap-10">
            <Link
              to="/"
              className="text-2xl font-black tracking-tight flex items-center gap-2 group"
            >
              <span className="w-10 h-10 bg-gradient-to-br from-accent to-accent-alt rounded-xl flex items-center justify-center text-white shadow-glow group-hover:scale-105 group-hover:rotate-3 transition-all duration-300 text-xl">
                ظ
              </span>
              <span className="hidden sm:block">ظبطهالك</span>
            </Link>

            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive =
                  location.pathname === link.to ||
                  (link.to !== '/' && location.pathname.startsWith(link.to));
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`relative px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200 ${
                      isActive
                        ? 'bg-accent/10 text-accent shadow-sm'
                        : 'text-text-muted hover:text-text-primary hover:bg-surface-2/50 hover:-translate-y-0.5'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            {/* Desktop Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="hidden md:flex p-2.5 rounded-xl bg-surface-2/50 border border-border text-text-muted hover:text-accent hover:border-accent hover:-translate-y-0.5 transition-all duration-200"
            >
              {theme === 'dark' ? (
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
                    strokeWidth={2}
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              ) : (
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
                    strokeWidth={2}
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              )}
            </button>

            {user ? (
              <div className="hidden md:flex items-center gap-3">
                {user.role === 'ADMIN' && (
                  <Link
                    to="/admin"
                    className="btn-secondary !py-2.5 !px-4 text-xs flex items-center gap-2"
                  >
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
                        d="M9 17v-2a4 4 0 014-4h2a4 4 0 014 4v2M9 7a4 4 0 108 0 4 4 0 00-8 0z"
                      />
                    </svg>
                    لوحة التحكم
                  </Link>
                )}
                <Link
                  to="/profile"
                  className="text-text-primary text-sm font-bold hover:text-accent transition px-3 py-2 rounded-xl hover:bg-surface-2/50"
                >
                  {user.name}
                </Link>
                <button
                  onClick={logout}
                  className="p-2.5 rounded-xl bg-danger/5 border border-danger/20 text-danger hover:bg-danger/10 hover:-translate-y-0.5 transition-all"
                >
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
                      strokeWidth={2}
                      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                    />
                  </svg>
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden md:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-2/50 border border-border text-text-primary hover:border-accent hover:text-accent hover:-translate-y-0.5 transition-all text-sm font-bold"
              >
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
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
                تسجيل الدخول
              </Link>
            )}

            <Link
              to="/cart"
              className={`relative p-2.5 rounded-xl bg-surface-2/50 border border-border text-text-primary hover:text-accent hover:border-accent hover:-translate-y-0.5 transition-all duration-200 ${isBumping ? 'animate-bump' : ''}`}
            >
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
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -end-1 bg-accent text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full shadow-glow">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-text-primary ml-1"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={
                    isMenuOpen
                      ? 'M6 18L18 6M6 6l12 12'
                      : 'M4 6h16M4 12h16M4 18h16'
                  }
                />
              </svg>
            </button>
          </div>
        </nav>
        <PrintLine />
      </header>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-4 sm:bottom-6 left-0 right-0 z-[100] flex justify-center px-4 animate-slideUp">
          <div className="bg-surface border border-accent/30 shadow-glow rounded-2xl p-3 sm:p-4 flex items-center gap-3 sm:gap-4 backdrop-blur-xl w-full max-w-md">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-success/10 text-success flex items-center justify-center flex-shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 sm:h-7 sm:w-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-text-primary text-sm sm:text-lg">
                تمت الإضافة إلى السلة
              </p>
              <p className="text-xs sm:text-sm text-text-muted truncate">
                {toast}
              </p>
            </div>
            <Link
              to="/cart"
              className="btn-primary !py-2 !px-3 sm:!py-2.5 sm:!px-5 text-xs sm:text-sm flex-shrink-0"
            >
              عرض السلة
            </Link>
          </div>
        </div>
      )}

      {/* Mobile Menu (Floating Drawer) */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fadeIn"
            onClick={() => setIsMenuOpen(false)}
          />

          <div className="relative ml-auto h-full w-[85%] max-w-sm bg-surface border-l border-border shadow-2xl flex flex-col animate-slideInRight">
            {/* Header Section */}
            <div className="flex justify-between items-center p-6 flex-shrink-0 border-b border-border">
              <Link
                to="/"
                className="text-2xl font-black tracking-tight flex items-center gap-2"
              >
                <span className="w-10 h-10 bg-gradient-to-br from-accent to-accent-alt rounded-xl flex items-center justify-center text-white shadow-glow">
                  ظ
                </span>
                <span>ظبطهالك</span>
              </Link>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-2 text-text-muted hover:text-danger transition"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Nav Links Section (Scrollable) */}
            <div className="flex-grow min-w-0 overflow-y-auto px-6 py-8">
              <div className="flex flex-col gap-3 text-2xl font-extrabold">
                {navLinks.map((link, idx) => {
                  const isActive =
                    location.pathname === link.to ||
                    (link.to !== '/' && location.pathname.startsWith(link.to));
                  return (
                    <Link
                      key={link.to}
                      to={link.to}
                      className={`px-6 py-4 rounded-2xl transition-all duration-200 ${isActive ? 'bg-accent/10 text-accent shadow-sm' : 'text-text-muted hover:bg-surface-2 hover:translate-x-2'}`}
                      style={{ animationDelay: `${idx * 50}ms` }}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>

              {/* Mobile Theme Toggle (Inside Drawer) */}
              <button
                onClick={toggleTheme}
                className="w-full mt-8 flex items-center gap-3 px-6 py-4 rounded-2xl text-text-muted hover:bg-surface-2 transition text-lg font-bold"
              >
                {theme === 'dark' ? (
                  <>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                      />
                    </svg>
                    الوضع الفاتح
                  </>
                ) : (
                  <>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                      />
                    </svg>
                    الوضع الداكن
                  </>
                )}
              </button>
            </div>

            {/* Auth/Profile Section (Fixed Bottom) */}
            <div className="p-6 border-t border-border flex-shrink-0 bg-surface/80 backdrop-blur-xl">
              {user ? (
                <div className="flex flex-col gap-2 text-lg font-bold">
                  {user.role === 'ADMIN' && (
                    <Link
                      to="/admin"
                      className="text-accent flex items-center gap-2 px-6 py-3 rounded-xl hover:bg-accent/5 transition"
                    >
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
                          strokeWidth={2}
                          d="M9 17v-2a4 4 0 014-4h2a4 4 0 014 4v2M9 7a4 4 0 108 0 4 4 0 00-8 0z"
                        />
                      </svg>
                      لوحة التحكم
                    </Link>
                  )}
                  <Link
                    to="/profile"
                    className="text-text-primary flex items-center gap-2 px-6 py-3 rounded-xl hover:bg-surface-2 transition"
                  >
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
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                    {user.name}
                  </Link>
                  <button
                    onClick={logout}
                    className="text-danger flex items-center gap-2 px-6 py-3 rounded-xl hover:bg-danger/5 transition"
                  >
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
                        strokeWidth={2}
                        d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                      />
                    </svg>
                    تسجيل الخروج
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="btn-primary w-full text-lg py-4 flex items-center justify-center gap-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                    />
                  </svg>
                  تسجيل الدخول
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main
        className={`flex-grow relative z-10 ${location.pathname === '/' ? 'w-full' : 'container mx-auto px-4 md:px-8 py-8 md:py-12 w-full max-w-7xl'}`}
      >
        <div key={location.pathname} className="animate-fadeIn">
          <Outlet />
        </div>
      </main>

      {/* Enhanced Footer */}
      <footer className="bg-surface/50 border-t border-border/50 mt-12 backdrop-blur-sm transition-colors duration-300 relative z-10">
        <div className="container mx-auto px-4 md:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div>
              <h3 className="text-xl font-black text-text-primary mb-2 flex items-center gap-2">
                <span className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-white text-sm">
                  ظ
                </span>
                ظبطهالك
              </h3>
              <p className="text-text-muted text-sm font-medium leading-relaxed">
                ورشة هندسية متخصصة بطباعة ثلاثية الأبعاد وتصنيع الطابعات. نحول
                أفكارك إلى واقع ملموس.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-text-primary mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-text-muted text-sm font-medium">
                <li>
                  <Link to="/products" className="hover:text-accent transition">
                    المنتجات
                  </Link>
                </li>
                <li>
                  <Link
                    to="/custom-request"
                    className="hover:text-accent transition"
                  >
                    طلب طباعة خاصة
                  </Link>
                </li>
                <li>
                  <Link to="/printers" className="hover:text-accent transition">
                    الطابعات
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-text-primary mb-4">المساعدة</h4>
              <ul className="space-y-2 text-text-muted text-sm font-medium">
                <li>
                  <Link
                    to="/track-order"
                    className="hover:text-accent transition"
                  >
                    تتبع الطلب
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-accent transition">
                    من نحن
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-text-muted text-sm font-medium text-center md:text-right">
              صنع بدقة بواسطة لؤي رائد - تطوير باسم عصام ©{' '}
              {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import {
  Link,
  Outlet,
  useLocation,
  Navigate,
  useNavigate,
} from 'react-router-dom';
import { useTheme } from '../features/theme/ThemeContext';
import { useAuth } from '../features/auth/AuthContext';

export default function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  /* Prevent background scrolling when mobile sidebar is open */
  useEffect(() => {
    document.body.style.overflow = isSidebarOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isSidebarOpen]);

  /* Close mobile sidebar after navigation */
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  /* Close mobile sidebar when switching to desktop */
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsSidebarOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  if (!user || user.role !== 'ADMIN') {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    {
      path: '/admin',
      label: 'الرئيسية',
      icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
    },
    {
      path: '/admin/orders',
      label: 'الطلبات',
      icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01',
    },
    {
      path: '/admin/custom-requests',
      label: 'الطلبات المخصصة',
      icon: 'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4',
    },
    {
      path: '/admin/products',
      label: 'المنتجات',
      icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4',
    },
    {
      path: '/admin/categories',
      label: 'التصنيفات',
      icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2H7a2 2 0 00-2 2v2M18 8h.01',
    },
    {
      path: '/admin/inventory',
      label: 'المخزون',
      icon: 'M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4',
    },
    {
      path: '/admin/printers',
      label: 'الطابعات',
      icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2H7a2 2 0 00-2 2v2M18 8h.01',
    },
    {
      path: '/admin/customers',
      label: 'العملاء',
      icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
    },
    {
      path: '/admin/reports',
      label: 'التقارير',
      icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
    },
    {
      path: '/admin/audit-log',
      label: 'سجل التدقيق',
      icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4',
    },
    {
      path: '/admin/settings',
      label: 'الإعدادات',
      icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-1.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.608-3.31-.826-2.37-2.37a1.724 1.724 0 001.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z',
    },
  ];

  const ThemeIcon = () =>
    theme === 'dark' ? (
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
    );

  return (
    <div
      className="
    min-h-screen
    bg-bg
    transition-colors
    duration-300
    px-3
    sm:px-4
    lg:px-5
    xl:px-6
  "
      dir="ltr"
    >
      {/* =====================================================
          MOBILE BACKDROP
      ====================================================== */}

      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* =====================================================
          MAIN APP SHELL
      ====================================================== */}
      <div className="flex min-h-screen flex-row gap-0 md:gap-6">
        {/* ===================================================
            SIDEBAR
        ==================================================== */}

        <aside
          dir="rtl"
          className={`
            fixed right-0 top-0 z-50
            flex h-screen w-[290px] flex-shrink-0 flex-col
            overflow-hidden
            border-l border-border
            bg-surface
            shadow-2xl
            transition-all duration-300 ease-out

            md:sticky md:top-4
            md:z-20
            md:h-[calc(100vh-2rem)]
            md:rounded-2xl
            md:border
            md:shadow-soft-light
            dark:md:shadow-soft-dark

            ${
              isSidebarOpen
                ? 'translate-x-0'
                : 'translate-x-full md:translate-x-0'
            }

            ${isCollapsed ? 'md:w-[104px]' : 'md:w-[285px]'}
          `}
        >
          {/* SIDEBAR HEADER */}

          <div
            className={`
              flex min-h-[76px]
              items-center
              border-b border-border
              px-3
              ${
                isCollapsed
                  ? 'md:flex-col md:justify-center md:gap-2'
                  : 'justify-between'
              }
            `}
          >
            <Link
              to="/"
              className={`
                flex min-w-0 items-center gap-3
                transition-opacity hover:opacity-90
                ${isCollapsed ? 'md:justify-center' : ''}
              `}
            >
              <span
                className={`
                  flex flex-shrink-0 items-center justify-center
                  rounded-xl
                  bg-gradient-to-br from-accent to-accent-alt
                  font-black text-white shadow-glow
                  ${isCollapsed ? 'h-10 w-10 text-base' : 'h-11 w-11 text-lg'}
                `}
              >
                ظ
              </span>

              {!isCollapsed && (
                <div className="min-w-0">
                  <h2 className="truncate text-lg font-black tracking-tight text-text-primary">
                    ظبطهالك
                  </h2>

                  <p className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.18em] text-text-muted">
                    Admin Panel
                  </p>
                </div>
              )}
            </Link>

            <div
              className={`
                flex items-center gap-1.5
                ${isCollapsed ? 'md:flex-col' : ''}
              `}
            >
              {/* Theme */}

              <button
                type="button"
                onClick={toggleTheme}
                aria-label="تغيير المظهر"
                className="
                  flex h-9 w-9 items-center justify-center
                  rounded-xl
                  border border-border
                  bg-surface-2
                  text-text-muted
                  transition-all
                  hover:border-accent
                  hover:bg-accent/10
                  hover:text-accent
                  active:scale-95
                "
              >
                <ThemeIcon />
              </button>

              {/* Desktop Collapse */}

              <button
                type="button"
                onClick={() => setIsCollapsed((prev) => !prev)}
                aria-label={isCollapsed ? 'توسيع القائمة' : 'تصغير القائمة'}
                title={isCollapsed ? 'توسيع القائمة' : 'تصغير القائمة'}
                className="
                  hidden md:flex h-9 w-9
                  items-center justify-center
                  rounded-xl
                  text-text-muted
                  transition-all duration-200
                  hover:bg-surface-2 hover:text-accent
                  active:scale-95
                "
              >
                {!isCollapsed ? (
                  // Collapsed state: points left (<<) to pull it open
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
                      d="M11 19l-7-7 7-7m8 14l-7-7 7-7"
                    />
                  </svg>
                ) : (
                  // Expanded state: points right (>>) to push it close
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
                      d="M13 5l7 7-7 7M5 5l7 7-7 7"
                    />
                  </svg>
                )}
              </button>

              {/* Mobile Close */}

              <button
                type="button"
                onClick={() => setIsSidebarOpen(false)}
                aria-label="إغلاق القائمة"
                className="
                  flex h-10 w-10 items-center justify-center
                  rounded-xl
                  text-text-muted
                  transition-all
                  hover:bg-danger/10
                  hover:text-danger
                  active:scale-95
                  md:hidden
                "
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
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* SIDEBAR LABEL */}

          {!isCollapsed && (
            <div className="px-5 pb-2 pt-5">
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-text-muted/50">
                الإدارة
              </p>
            </div>
          )}

          {/* NAVIGATION */}

          <nav className="flex-1 overflow-x-hidden overflow-y-auto px-3 pb-4 scrollbar-hide">
            <div className="space-y-1">
              {navItems.map((item) => {
                const isActive =
                  item.path === '/admin'
                    ? location.pathname === '/admin'
                    : location.pathname.startsWith(item.path);

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsSidebarOpen(false)}
                    title={isCollapsed ? item.label : undefined}
                    className={`
                      group relative
                      flex min-h-[48px]
                      items-center
                      gap-3
                      rounded-xl
                      px-3.5
                      transition-all duration-200

                      ${isCollapsed ? 'md:justify-center md:px-2' : ''}

                      ${
                        isActive
                          ? `
                            bg-accent/10
                            font-bold
                            text-accent
                            shadow-sm
                          `
                          : `
                            text-text-muted
                            hover:bg-surface-2
                            hover:text-text-primary
                          `
                      }
                    `}
                  >
                    {/* Active indicator */}

                    {isActive && !isCollapsed && (
                      <span
                        className="
                          absolute right-0 top-1/2
                          h-7 w-1
                          -translate-y-1/2
                          rounded-s-full
                          bg-accent
                          shadow-[0_0_12px_rgba(255,122,26,0.55)]
                        "
                      />
                    )}

                    <span
                      className={`
                        flex h-9 w-9 flex-shrink-0
                        items-center justify-center
                        rounded-lg
                        transition-all duration-200
                        ${
                          isActive
                            ? 'bg-accent/15 text-accent'
                            : 'text-text-muted group-hover:bg-bg group-hover:text-text-primary'
                        }
                      `}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-[19px] w-[19px] transition-transform duration-200 group-hover:scale-110"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d={item.icon}
                        />
                      </svg>
                    </span>

                    {!isCollapsed && (
                      <span className="truncate text-[14px] font-medium">
                        {item.label}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* SIDEBAR FOOTER */}

          <div className="border-t border-border bg-surface/80 p-3">
            {/* User */}

            <div
              className={`
                mb-2 flex items-center gap-3 rounded-xl
                p-2
                ${isCollapsed ? 'md:justify-center' : ''}
              `}
            >
              <div
                className="
                  flex h-10 w-10 flex-shrink-0
                  items-center justify-center
                  rounded-full
                  border border-accent/30
                  bg-gradient-to-br from-accent/20 to-accent-alt/20
                  text-base font-black
                  text-accent
                "
              >
                {user.name.charAt(0)}
              </div>

              {!isCollapsed && (
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-text-primary">
                    {user.name}
                  </p>

                  <p className="mt-0.5 text-[10px] font-medium text-text-muted">
                    مدير النظام
                  </p>
                </div>
              )}
            </div>

            {/* Store */}

            <Link
              to="/"
              title={isCollapsed ? 'العودة للمتجر' : undefined}
              className={`
                flex min-h-[44px]
                items-center justify-center
                gap-2
                rounded-xl
                bg-surface-2
                text-xs font-bold
                text-text-primary
                transition-all
                hover:bg-border
                active:scale-[0.98]
                ${isCollapsed ? 'md:px-0' : ''}
              `}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-[18px] w-[18px] flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>

              {!isCollapsed && 'العودة للمتجر'}
            </Link>

            {/* Logout */}

            <button
              type="button"
              onClick={handleLogout}
              title={isCollapsed ? 'تسجيل الخروج' : undefined}
              className={`
                mt-2
                flex min-h-[44px] w-full
                items-center justify-center
                gap-2
                rounded-xl
                bg-danger/10
                text-xs font-bold
                text-danger
                transition-all
                hover:bg-danger/20
                active:scale-[0.98]
              `}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-[18px] w-[18px] flex-shrink-0"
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

              {!isCollapsed && 'تسجيل الخروج'}
            </button>
          </div>
        </aside>

        {/* ===================================================
            MAIN CONTENT
        ==================================================== */}

        <div dir="rtl" className="min-w-0 flex-1 px-0 md:py-4 md:pr-0">
          {/* =================================================
              MOBILE HEADER
          ================================================== */}

          <header
            className="
              sticky top-0 z-30
              flex h-16
              items-center justify-between
              border-b border-border
              bg-surface/85
              px-4
              shadow-sm
              backdrop-blur-xl
              md:hidden
            "
          >
            {/* Menu */}

            <button
              type="button"
              onClick={() => setIsSidebarOpen(true)}
              aria-label="فتح القائمة"
              className="
                flex h-10 w-10
                items-center justify-center
                rounded-xl
                text-text-primary
                transition
                hover:bg-surface-2
                active:scale-95
              "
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
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>

            {/* Logo */}

            <Link to="/" className="flex items-center gap-2">
              <span
                className="
                  flex h-9 w-9
                  items-center justify-center
                  rounded-xl
                  bg-gradient-to-br
                  from-accent
                  to-accent-alt
                  text-sm font-black
                  text-white
                  shadow-glow
                "
              >
                ظ
              </span>

              <div className="text-right">
                <h2 className="text-sm font-black text-text-primary">
                  ظبطهالك
                </h2>

                <p className="text-[8px] font-bold uppercase tracking-widest text-text-muted">
                  Admin
                </p>
              </div>
            </Link>

            {/* Spacer */}

            <div className="h-10 w-10" />
          </header>

          {/* =================================================
              DESKTOP HEADER
          ================================================== */}

          <header
            className="
              sticky top-4 z-30
              hidden h-[68px]
              items-center justify-between
              rounded-2xl
              border border-border
              bg-surface/70
              px-6 lg:px-8
              shadow-soft-light
              backdrop-blur-xl
              dark:shadow-soft-dark
              md:flex
            "
          >
            <div>
              <p className="mb-0.5 text-[9px] font-black uppercase tracking-[0.2em] text-accent">
                ADMINISTRATION
              </p>

              <h1 className="text-lg font-black tracking-tight text-text-primary">
                لوحة التحكم
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 rounded-xl border border-border bg-surface-2 px-3 py-2 lg:flex">
                <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />

                <span className="text-[11px] font-bold text-text-muted">
                  النظام يعمل
                </span>
              </div>

              <div
                className="
                  flex h-10 w-10
                  items-center justify-center
                  rounded-xl
                  bg-accent/10
                  text-sm font-black
                  text-accent
                "
              >
                {user.name.charAt(0)}
              </div>
            </div>
          </header>

          {/* =================================================
              PAGE CONTENT
          ================================================== */}

          <main className="px-4 py-6 sm:px-6 md:px-0 md:py-6 lg:py-8">
            <div key={location.pathname} className="animate-fadeIn">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import ProductCard from '../../components/storefront/ProductCard';
import PrintLine from '../../components/common/PrintLine';

export default function Home() {
  const { data: products, loading } = useFetch('products');

  const features = [
    {
      title: 'تصنيع دقيق',
      desc: 'تقنيات FDM المتقدمة لضمان تفاصيل حادة وأسطح نظيفة تعكس الاحترافية.',
      icon: 'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4',
    },
    {
      title: 'مواد هندسية',
      desc: 'نطبع بمواد عالية الجودة مثل PLA, ABS, و PETG لتناسب جميع الاستخدامات.',
      icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4',
    },
    {
      title: 'دعم مهندس',
      desc: 'استشارات مباشرة من المهندس لؤي رائد لاختيار أفضل التصاميم والمواد.',
      icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    },
  ];

  const stats = [
    { value: '+500', label: 'قطعة مُصنعة' },
    { value: '99%', label: 'دقة الطباعة' },
    { value: '6', label: 'مواد مختلفة' },
    { value: '24/7', label: 'دعم هندسي' },
  ];

  const featuredProducts =
    products?.filter((product) => product.featured) || [];

  return (
    <div className="relative w-full overflow-x-clip">
      {/* =====================================================
          HERO
      ====================================================== */}

      <section className="relative isolate overflow-hidden">
        {/* Background grid */}
        <div
          className="
            absolute
            inset-0
            bg-grid
            opacity-40
            pointer-events-none
            -z-10
            [mask-image:radial-gradient(ellipse_at_center,black_15%,transparent_72%)]
          "
        />

        {/* Main orange glow */}
        <div
          className="
            absolute
            -top-24
            right-[10%]
            w-[420px]
            h-[420px]
            rounded-full
            bg-accent/10
            blur-[120px]
            pointer-events-none
            -z-10
          "
        />

        {/* Secondary teal glow */}
        <div
          className="
            absolute
            top-40
            left-[8%]
            w-[320px]
            h-[320px]
            rounded-full
            bg-accent-alt/8
            blur-[110px]
            pointer-events-none
            -z-10
          "
        />

        {/* Hero content */}
        <div
          className="
            relative
            z-10
            max-w-6xl
            mx-auto
            px-4
            sm:px-6
            lg:px-8
            pt-8
            sm:pt-10
            md:pt-12
            pb-12
            md:pb-16
          "
        >
          {/* Badge */}
          <div className="flex justify-center mb-6 md:mb-7">
            <div
              className="
                inline-flex
                items-center
                gap-2
                px-4
                py-2
                rounded-full
                bg-surface/80
                backdrop-blur-sm
                border
                border-border
                shadow-sm
              "
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-50 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>

              <span className="text-xs sm:text-sm font-bold text-text-muted">
                ورشة هندسية متخصصة بالطباعة ثلاثية الأبعاد
              </span>
            </div>
          </div>

          {/* Hero text */}
          <div className="text-center max-w-5xl mx-auto">
            <p className="section-number mb-3 md:mb-4 text-[9px] sm:text-[10px]">
              3D PRINTING / ENGINEERING / PRECISION
            </p>

            <h1
              className="
                text-[2.7rem]
                sm:text-5xl
                md:text-6xl
                lg:text-7xl
                xl:text-[5.5rem]
                font-black
                tracking-tight
                leading-[1.12]
                mb-5
                md:mb-6
              "
            >
              نحوّل أفكارك إلى
              <br />
              <span
                className="
                  text-transparent
                  bg-clip-text
                  bg-gradient-to-l
                  from-accent
                  via-accent
                  to-accent-alt
                "
              >
                واقع ملموس
              </span>
            </h1>

            {/* Print line */}
            <div className="mx-auto w-36 sm:w-48 md:w-56 mb-6 md:mb-7">
              <PrintLine />
            </div>

            {/* Description */}
            <p
              className="
                max-w-2xl
                mx-auto
                text-text-muted
                text-sm
                sm:text-base
                md:text-lg
                leading-7
                md:leading-8
                font-medium
                mb-7
                md:mb-8
              "
            >
              منتجات جاهزة، طلبات مخصصة، وحلول طباعة ثلاثية الأبعاد مصممة بدقة
              هندسية لتخرج فكرتك من الشاشة إلى الواقع.
            </p>

            {/* Buttons */}
            <div
              className="
                flex
                flex-col
                sm:flex-row
                items-stretch
                sm:items-center
                justify-center
                gap-3
              "
            >
              <Link
                to="/products"
                className="
                  btn-primary
                  text-sm
                  md:text-base
                  min-w-[180px]
                "
              >
                تصفح المنتجات
              </Link>

              <Link
                to="/custom-request"
                className="
                  btn-secondary
                  text-sm
                  md:text-base
                  min-w-[180px]
                "
              >
                اطلب طباعة خاصة
              </Link>
            </div>
          </div>

          {/* Technical information */}
          <div
            className="
              hidden
              md:flex
              justify-between
              items-center
              mt-10
              pt-4
              border-t
              border-border/40
              text-[9px]
              font-mono
              text-text-muted/40
              tracking-[0.15em]
              uppercase
            "
          >
            <span>PRECISION / 0.1 MM</span>
            <span>EST. 2026</span>
            <span>ENGINEERED TO LAST</span>
          </div>
        </div>
      </section>

      {/* =====================================================
          STATS
      ====================================================== */}

      <section className="px-4 sm:px-6 lg:px-8 mt-4 md:mt-6">
        <div
          className="
      max-w-6xl
      mx-auto
      card
      overflow-hidden
      !rounded-[1.5rem]
      md:!rounded-[2rem]
    "
        >
          <div className="grid grid-cols-2 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`
        px-4 py-6
        sm:px-6 sm:py-7
        md:py-8
        text-center
        hover:bg-accent/[0.025]
        transition-colors

        ${index === 0 ? 'border-l border-b border-border' : ''}
        ${index === 1 ? 'border-b border-border' : ''}
        ${index === 2 ? 'border-l border-border' : ''}

        md:border-b-0
        md:border-l
        md:last:border-l-0
      `}
              >
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-accent mb-1">
                  {stat.value}
                </h3>

                <p className="text-[10px] sm:text-xs md:text-sm text-text-muted font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          FEATURED PRODUCTS
      ====================================================== */}

      <section className="px-4 sm:px-6 lg:px-8 mt-16 md:mt-20">
        <div className="max-w-6xl mx-auto">
          <div
            className="
              flex
              flex-col
              sm:flex-row
              justify-between
              items-start
              sm:items-end
              gap-4
              mb-8
              md:mb-10
            "
          >
            <div>
              <span className="text-accent font-bold text-sm mb-2 block">
                منتجاتنا
              </span>

              <h2 className="font-black text-2xl sm:text-3xl md:text-4xl">
                قطع مميزة صُممت بعناية
              </h2>
            </div>

            <Link to="/products" className="btn-ghost">
              عرض كل المنتجات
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
                  strokeWidth={2.5}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="card h-[400px] animate-pulse bg-surface-2"
                />
              ))}
            </div>
          ) : featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="card py-16 text-center">
              <p className="text-text-muted">لا توجد منتجات مميزة حاليًا.</p>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================
          FEATURES
      ====================================================== */}

      <section className="px-4 sm:px-6 lg:px-8 mt-16 md:mt-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
            <span className="text-accent font-bold text-sm mb-2 block">
              لماذا نحن؟
            </span>

            <h2 className="font-black text-2xl sm:text-3xl md:text-4xl">
              هندسة تلتقي بالإبداع
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="
                  card
                  p-6
                  md:p-8
                  group
                  hover:border-accent
                  transition-all
                  duration-500
                  relative
                  overflow-hidden
                "
              >
                <div
                  className="
                    absolute
                    top-0
                    right-0
                    w-32
                    h-32
                    bg-accent/5
                    rounded-full
                    blur-2xl
                    group-hover:bg-accent/10
                    transition-all
                    duration-500
                  "
                />

                <div className="relative z-10">
                  <div
                    className="
                      w-14
                      h-14
                      rounded-2xl
                      bg-accent/10
                      border
                      border-accent/20
                      flex
                      items-center
                      justify-center
                      text-accent
                      mb-6
                      group-hover:scale-110
                      group-hover:bg-accent
                      group-hover:text-white
                      transition-all
                      duration-500
                    "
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
                        d={feature.icon}
                      />
                    </svg>
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold mb-3">
                    {feature.title}
                  </h3>

                  <p className="text-text-muted leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          CTA
      ====================================================== */}

      <section className="px-4 sm:px-6 lg:px-8 mt-16 md:mt-20 pb-4">
        <div
          className="
            max-w-6xl
            mx-auto
            relative
            rounded-[2rem]
            overflow-hidden
            bg-gradient-to-br
            from-accent
            to-accent-alt
            p-10
            sm:p-12
            md:p-16
            text-center
            shadow-glow
          "
        >
          {/* Abstract Shapes */}
          <div
            className="
              absolute
              top-0
              left-0
              w-80
              h-80
              bg-white/10
              rounded-full
              blur-3xl
              -translate-x-1/2
              -translate-y-1/2
            "
          />

          <div
            className="
              absolute
              bottom-0
              right-0
              w-80
              h-80
              bg-black/10
              rounded-full
              blur-3xl
              translate-x-1/2
              translate-y-1/2
            "
          />

          <div className="relative z-10 text-white max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-black mb-4 leading-tight">
              لديك فكرة تحتاج إلى تجسيد؟
            </h2>

            <p className="text-white/80 text-base md:text-xl mb-8 md:mb-10 font-medium leading-relaxed">
              سواء كان لديك ملف 3D جاهز أو مجرد فكرة في خيالك، نحن هنا لتحويلها
              إلى منتج ملموس بدقة هندسية.
            </p>

            <Link
              to="/custom-request"
              className="
                inline-flex
                items-center
                gap-2
                bg-white
                text-accent
                font-bold
                py-3.5
                px-8
                md:py-4
                md:px-10
                rounded-2xl
                transition-all
                duration-300
                hover:scale-105
                active:scale-95
                shadow-xl
              "
            >
              ابدأ طلبك الآن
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
                  strokeWidth={3}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

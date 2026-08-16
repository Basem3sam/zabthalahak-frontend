import React from 'react';
import { Link } from 'react-router-dom';

export default function About() {
  const phoneNumber = '01012345678';
  const whatsappNumber = '201012345678';

  return (
    <div className="max-w-4xl mx-auto py-8 md:py-12 space-y-8">
      <h1 className="text-4xl font-bold mb-8 text-center">عن ظبطهالك</h1>

      {/* Story */}
      <div className="card mb-8">
        <h2 className="text-2xl font-bold mb-4 text-accent">قصتنا</h2>

        <p className="text-text-muted leading-relaxed mb-4">
          "ظبطهالك" هي ورشة هندسية متخصصة في الطباعة ثلاثية الأبعاد وتصنيع
          الطابعات، أسسها المهندس{' '}
          <span className="text-text-primary font-bold">لؤي رائد</span>. نحن
          لسنا مجرد متجر إلكتروني، بل نحن شركاؤك في تحويل الأفكار إلى واقع ملموس
          بدقة واحترافية.
        </p>

        <p className="text-text-muted leading-relaxed">
          بدأنا كمشروع يحاكي شغف الهندسة والتصنيع، ونهدف إلى تقديم منتجات عالية
          الجودة، سواء كانت قطعاً جاهزة، أو طلبات تخصيصية، أو طابعات مصنوعة
          بعناية فائقة.
        </p>
      </div>

      {/* Contact + Payment */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Contact */}
        <div className="card">
          <h2 className="text-2xl font-bold mb-4 text-accent">تواصل معنا</h2>

          <div className="space-y-4 text-text-muted">
            {/* Phone */}
            <a
              href={`tel:${phoneNumber}`}
              className="flex items-center gap-3 hover:text-accent transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-accent flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>

              <span className="ltr-content font-mono">{phoneNumber}</span>
            </a>

            {/* WhatsApp */}
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 hover:text-accent transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-accent flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 11.5a8.38 8.38 0 01-9 8.5 8.5 8.5 0 01-4.1-1.05L3 20l1.1-4.65A8.5 8.5 0 1112 20"
                />
              </svg>

              <span>تواصل معنا عبر واتساب</span>
            </a>

            {/* Email */}
            <a
              href="mailto:info@zabthalahak.com"
              className="flex items-center gap-3 hover:text-accent transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-accent flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>

              <span className="ltr-content font-mono">
                info@zabthalahak.com
              </span>
            </a>
          </div>
        </div>

        {/* Payment & Shipping */}
        <div className="card">
          <h2 className="text-2xl font-bold mb-4 text-accent">
            سياسة الدفع والشحن
          </h2>

          <p className="text-text-muted text-sm leading-relaxed">
            حالياً، لا نستخدم بوابات دفع إلكترونية. يتم تأكيد الطلب والتواصل معك
            هاتفياً لترتيب عملية الدفع والشحن بما يتناسب معك.
            <br />
            <br />
            لأي استفسارات حول المنتجات أو طلبات الطباعة الخاصة، تفضل بزيارة صفحة{' '}
            <Link
              to="/custom-request"
              className="text-accent font-bold hover:underline"
            >
              طلب خاص
            </Link>{' '}
            أو تواصل معنا مباشرة.
          </p>
        </div>
      </div>

      {/* Social Media */}
      <div className="card">
        <h2 className="text-2xl font-bold mb-4 text-accent">تابعنا</h2>

        <p className="text-text-muted leading-relaxed mb-6">
          تابعنا على منصات التواصل الاجتماعي لمعرفة آخر المنتجات والمشاريع
          والأعمال التي نقوم بتنفيذها.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Instagram */}
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="flex items-center gap-3 rounded-xl border border-border bg-surface-2 p-4 text-text-muted transition hover:border-accent hover:text-accent"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <rect
                width="20"
                height="20"
                x="2"
                y="2"
                rx="5"
                ry="5"
                strokeWidth="2"
              />
              <circle cx="12" cy="12" r="4" strokeWidth="2" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
            </svg>

            <span className="font-bold">Instagram</span>
          </a>

          {/* Facebook */}
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="flex items-center gap-3 rounded-xl border border-border bg-surface-2 p-4 text-text-muted transition hover:border-accent hover:text-accent"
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
                d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3V2z"
              />
            </svg>

            <span className="font-bold">Facebook</span>
          </a>

          {/* TikTok */}
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="flex items-center gap-3 rounded-xl border border-border bg-surface-2 p-4 text-text-muted transition hover:border-accent hover:text-accent"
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
                d="M9 12a4 4 0 104 4V8a4 4 0 004 4"
              />
            </svg>

            <span className="font-bold">TikTok</span>
          </a>

          {/* WhatsApp */}
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-border bg-surface-2 p-4 text-text-muted transition hover:border-accent hover:text-accent"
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
                d="M21 11.5a8.38 8.38 0 01-9 8.5 8.5 8.5 0 01-4.1-1.05L3 20l1.1-4.65A8.5 8.5 0 1112 20"
              />
            </svg>

            <span className="font-bold">WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Custom Request */}
      <div className="card text-center">
        <h2 className="text-2xl font-bold mb-3 text-accent">لديك فكرة؟</h2>

        <p className="text-text-muted leading-relaxed mb-6">
          أرسل لنا تفاصيل فكرتك وسنساعدك في تحويلها إلى قطعة مطبوعة بجودة
          واحترافية.
        </p>

        <Link to="/custom-request" className="btn-primary inline-flex">
          اطلب طباعة خاصة
        </Link>
      </div>
    </div>
  );
}

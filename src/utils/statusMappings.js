export const statusConfig = {
  PENDING_CONFIRMATION: {
    text: 'بانتظار التأكيد',
    color: 'bg-warning/20 text-warning',
  },
  CONFIRMED: { text: 'تم التأكيد', color: 'bg-accent-alt/20 text-accent-alt' },
  PROCESSING: {
    text: 'قيد التجهيز',
    color: 'bg-accent-alt/20 text-accent-alt',
  },
  READY_TO_SHIP: { text: 'جاهز للشحن', color: 'bg-accent/20 text-accent' },
  SHIPPED: { text: 'تم الشحن', color: 'bg-accent/20 text-accent' },
  DELIVERED: { text: 'تم التسليم', color: 'bg-success/20 text-success' },
  CANCELLED: { text: 'ملغي', color: 'bg-danger/20 text-danger' },
  REJECTED: { text: 'مرفوض', color: 'bg-danger/20 text-danger' }, // Fixed: Added missing status
  PENDING: { text: 'بانتظار الدفع', color: 'bg-warning/20 text-warning' },
  AWAITING_CONFIRMATION: {
    text: 'بانتظار تأكيد الدفع',
    color: 'bg-warning/20 text-warning',
  },
  PAID: { text: 'مدفوع', color: 'bg-success/20 text-success' },
  FAILED: { text: 'فشل الدفع', color: 'bg-danger/20 text-danger' },
  SUBMITTED: { text: 'تم الإرسال', color: 'bg-warning/20 text-warning' },
  UNDER_REVIEW: {
    text: 'قيد المراجعة',
    color: 'bg-accent-alt/20 text-accent-alt',
  },
  QUOTED: { text: 'تم التسعير', color: 'bg-accent/20 text-accent' },
  NEEDS_INFORMATION: {
    text: 'يحتاج توضيح',
    color: 'bg-danger/20 text-danger animate-pulse',
  },
  CUSTOMER_APPROVED: {
    text: 'تمت الموافقة',
    color: 'bg-success/20 text-success',
  },
  ORDER_CREATED: { text: 'تم إنشاء طلب', color: 'bg-accent/20 text-accent' },
};

export const orderTransitions = {
  PENDING_CONFIRMATION: [
    { to: 'CONFIRMED', label: 'تأكيد الطلب', type: 'success' },
    { to: 'CANCELLED', label: 'إلغاء الطلب', type: 'danger' },
  ],
  CONFIRMED: [
    { to: 'PROCESSING', label: 'بدء التجهيز', type: 'primary' },
    { to: 'CANCELLED', label: 'إلغاء الطلب', type: 'danger' },
  ],
  PROCESSING: [{ to: 'READY_TO_SHIP', label: 'جاهز للشحن', type: 'success' }],
  READY_TO_SHIP: [{ to: 'SHIPPED', label: 'تم الشحن', type: 'primary' }],
  SHIPPED: [{ to: 'DELIVERED', label: 'تم التسليم', type: 'success' }],
};

export const paymentTransitions = {
  PENDING: [
    {
      to: 'AWAITING_CONFIRMATION',
      label: 'بانتظار تأكيد الدفع',
      type: 'warning',
    },
  ],
  AWAITING_CONFIRMATION: [
    { to: 'PAID', label: 'تأكيد الاستلام (مدفوع)', type: 'success' },
    { to: 'FAILED', label: 'فشل الدفع', type: 'danger' },
  ],
};

export const customRequestTransitions = {
  SUBMITTED: [
    { to: 'UNDER_REVIEW', label: 'بدء المراجعة', type: 'primary' },
    { to: 'REJECTED', label: 'رفض الطلب', type: 'danger' },
  ],
  UNDER_REVIEW: [
    { to: 'NEEDS_INFORMATION', label: 'طلب معلومات إضافية', type: 'warning' },
    { to: 'QUOTED', label: 'إرسال تسعيرة', type: 'success' },
  ],
  NEEDS_INFORMATION: [
    { to: 'UNDER_REVIEW', label: 'تم استلام المعلومات', type: 'primary' },
  ],
  QUOTED: [
    { to: 'CUSTOMER_APPROVED', label: 'العميل وافق (يدوي)', type: 'success' },
    { to: 'REJECTED', label: 'العميل رفض (يدوي)', type: 'danger' },
  ],
  CUSTOMER_APPROVED: [
    { to: 'ORDER_CREATED', label: 'إنشاء طلب رسمي', type: 'primary' },
  ],
};

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../features/auth/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('كلمتا المرور غير متطابقتين.');
      return;
    }

    if (formData.password.length < 6) {
      setError('يجب أن تتكون كلمة المرور من 6 أحرف على الأقل.');
      return;
    }

    const result = register(formData.name, formData.phone, formData.password);

    if (result.success) {
      navigate('/profile');
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="max-w-md mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold mb-8 text-center">إنشاء حساب جديد</h1>

      <form
        onSubmit={handleRegister}
        className="space-y-6 bg-surface p-6 md:p-8 rounded-xl border border-black/10 dark:border-white/5"
      >
        <div>
          <label className="block text-text-muted mb-2">الاسم الكامل *</label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="input-field"
            placeholder="مثال: أحمد محمد"
          />
        </div>

        <div>
          <label className="block text-text-muted mb-2">رقم الهاتف *</label>
          <input
            type="tel"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            className="input-field ltr-content text-start"
            dir="ltr"
            placeholder="01XXXXXXXXX"
          />
        </div>

        <div>
          <label className="block text-text-muted mb-2">كلمة المرور *</label>
          <input
            type="password"
            name="password"
            required
            value={formData.password}
            onChange={handleChange}
            className="input-field"
            placeholder="********"
          />
        </div>

        <div>
          <label className="block text-text-muted mb-2">
            تأكيد كلمة المرور *
          </label>
          <input
            type="password"
            name="confirmPassword"
            required
            value={formData.confirmPassword}
            onChange={handleChange}
            className="input-field"
            placeholder="********"
          />
        </div>

        {error && (
          <div className="bg-danger/10 border border-danger/30 text-danger px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        <button type="submit" className="btn-primary w-full">
          تسجيل الحساب
        </button>

        <div className="text-center text-sm text-text-muted">
          لديك حساب بالفعل؟{' '}
          <Link to="/login" className="text-accent hover:underline font-medium">
            تسجيل الدخول
          </Link>
        </div>
      </form>
    </div>
  );
}

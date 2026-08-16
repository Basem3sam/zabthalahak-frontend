import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../features/auth/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    const result = login(identifier, password);

    if (result.success) {
      // توجيه المدير للوحة التحكم والعميل للملف الشخصي
      navigate(result.role === 'ADMIN' ? '/admin' : '/profile');
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="max-w-md mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold mb-8 text-center">تسجيل الدخول</h1>

      <form
        onSubmit={handleLogin}
        className="space-y-6 bg-surface p-6 md:p-8 rounded-xl border border-black/10 dark:border-white/5"
      >
        <div>
          <label className="block text-text-muted mb-2">
            رقم الهاتف أو البريد الإلكتروني
          </label>
          <input
            type="text"
            required
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            className="input-field"
            placeholder="01XXXXXXXXX أو admin@zabthalahak.com"
          />
        </div>

        <div>
          <label className="block text-text-muted mb-2">كلمة المرور</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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
          تسجيل الدخول
        </button>

        <div className="text-center text-sm text-text-muted">
          ليس لديك حساب؟{' '}
          <Link
            to="/register"
            className="text-accent hover:underline font-medium"
          >
            إنشاء حساب جديد
          </Link>
        </div>
      </form>
    </div>
  );
}

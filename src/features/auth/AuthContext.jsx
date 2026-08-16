import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('zabthalahak_current_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem('zabthalahak_users') || '[]');
    if (!users.find((u) => u.email === 'admin@zabthalahak.com')) {
      users.push({
        id: 'ADMIN-1',
        name: 'لؤي رائد',
        email: 'admin@zabthalahak.com',
        phone: '01012345678',
        password: 'admin123',
        role: 'ADMIN',
      });
    }
    // إضافة عميل افتراضي للتجربة
    if (!users.find((u) => u.phone === '01012345678')) {
      users.push({
        id: 'USR-001',
        name: 'أحمد محمد',
        phone: '01012345678',
        password: '123456',
        role: 'CUSTOMER',
      });
    }
    localStorage.setItem('zabthalahak_users', JSON.stringify(users));
  }, []);

  const register = (name, phone, password) => {
    const users = JSON.parse(localStorage.getItem('zabthalahak_users') || '[]');
    if (users.find((u) => u.phone === phone)) {
      return {
        success: false,
        error: 'رقم الهاتف مسجل مسبقاً. يرجى تسجيل الدخول.',
      };
    }
    const newUser = {
      id: `USR-${Date.now()}`,
      name,
      phone,
      password,
      role: 'CUSTOMER',
    };
    users.push(newUser);
    localStorage.setItem('zabthalahak_users', JSON.stringify(users));
    const userData = { ...newUser };
    delete userData.password;
    setUser(userData);
    localStorage.setItem('zabthalahak_current_user', JSON.stringify(userData));
    return { success: true };
  };

  const login = (identifier, password) => {
    const users = JSON.parse(localStorage.getItem('zabthalahak_users') || '[]');
    const foundUser = users.find(
      (u) => u.phone === identifier || u.email === identifier,
    );
    if (!foundUser || foundUser.password !== password) {
      return { success: false, error: 'بيانات الدخول غير صحيحة.' };
    }
    const userData = {
      id: foundUser.id,
      name: foundUser.name,
      phone: foundUser.phone,
      role: foundUser.role,
    };
    setUser(userData);
    localStorage.setItem('zabthalahak_current_user', JSON.stringify(userData));
    return { success: true, role: foundUser.role };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('zabthalahak_current_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

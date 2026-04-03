'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { signUp, saveToken } from '@/lib/api';

export default function SignUpPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    firstName: '', lastName: '', phoneNumber: '',
    username: '', password: '', confirmPassword: '', acceptedPolicy: false,
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.firstName || !form.lastName || !form.phoneNumber || !form.username || !form.password || !form.confirmPassword) {
      setError('Заполните все поля'); return;
    }
    if (form.password !== form.confirmPassword) { setError('Пароли не совпадают'); return; }
    if (!form.acceptedPolicy) { setError('Примите политику конфиденциальности'); return; }
    setLoading(true);
    try {
      const { accessToken } = await signUp(form);
      saveToken(accessToken);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err?.message || 'Ошибка регистрации');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        .sign-up-bg {
          min-height: 100vh;
          background-image: url('/signIn-signUpbg.png');
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          padding: 40px 16px;
        }
        .sign-up-bg::before {
          content: '';
          position: absolute;
          inset: 0;
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          background: rgba(0,0,0,0.15);
        }
        .su-card {
          position: relative;
          z-index: 10;
          background: rgba(220,215,210,0.55);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border-radius: 20px;
          padding: 40px 40px 36px;
          width: 340px;
          display: flex;
          flex-direction: column;
          align-items: center;
          box-shadow: 0 8px 40px rgba(0,0,0,0.18);
          border: 1px solid rgba(255,255,255,0.35);
        }
        .su-title {
          font-size: 24px;
          font-weight: 700;
          color: #111;
          margin-bottom: 24px;
          font-family: var(--font-playfair), serif;
          text-align: center;
        }
        .su-field { width: 100%; margin-bottom: 16px; }
        .su-label {
          display: block;
          font-size: 13px;
          color: #555;
          margin-bottom: 4px;
          font-family: var(--font-montserrat), sans-serif;
        }
        .su-input {
          width: 100%;
          background: transparent;
          border: none;
          border-bottom: 1.5px solid #888;
          outline: none;
          font-size: 14px;
          color: #111;
          padding: 4px 0 6px;
          font-family: var(--font-montserrat), sans-serif;
          transition: border-color 0.2s;
        }
        .su-input:focus { border-bottom-color: #111; }
        .policy-row {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          width: 100%;
          margin-bottom: 16px;
          cursor: pointer;
        }
        .policy-row input { margin-top: 2px; accent-color: #111; width: 14px; height: 14px; }
        .policy-text {
          font-size: 11px;
          color: #555;
          font-family: var(--font-montserrat), sans-serif;
          line-height: 1.5;
        }
        .policy-text span { text-decoration: underline; color: #333; }
        .su-error {
          color: #c0392b;
          font-size: 12px;
          margin-bottom: 10px;
          text-align: center;
          font-family: var(--font-montserrat), sans-serif;
        }
        .su-btn {
          width: 100%;
          background: #111;
          color: #fff;
          border: none;
          border-radius: 999px;
          padding: 13px 0;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          font-family: var(--font-montserrat), sans-serif;
          transition: background 0.2s, opacity 0.2s;
          margin-bottom: 14px;
        }
        .su-btn:hover { background: #2c2c2c; }
        .su-btn:disabled { opacity: 0.55; cursor: not-allowed; }
        .su-login-link {
          font-size: 13px;
          color: #3b82f6;
          text-decoration: none;
          font-family: var(--font-montserrat), sans-serif;
        }
        .su-login-link:hover { text-decoration: underline; }
      `}</style>

      <div className="sign-up-bg">
        <div className="su-card">
          <h1 className="su-title">Зарегистрироваться</h1>

          <form onSubmit={handleSubmit} style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

            <div className="su-field">
              <label className="su-label">Ваше имя</label>
              <input className="su-input" type="text" name="firstName" placeholder="Ваше имя" value={form.firstName} onChange={handleChange} />
            </div>

            <div className="su-field">
              <label className="su-label">Фамилия</label>
              <input className="su-input" type="text" name="lastName" placeholder="Фамилия" value={form.lastName} onChange={handleChange} />
            </div>

            <div className="su-field">
              <label className="su-label">Ваш номер телефона</label>
              <input className="su-input" type="tel" name="phoneNumber" placeholder="+998901234567" value={form.phoneNumber} onChange={handleChange} />
            </div>

            <div className="su-field">
              <label className="su-label">Ваше имя пользователя</label>
              <input className="su-input" type="text" name="username" placeholder="Ваше имя пользователя" value={form.username} onChange={handleChange} />
            </div>

            <div className="su-field">
              <label className="su-label">Пароль</label>
              <input className="su-input" type="password" name="password" placeholder="Пароль" value={form.password} onChange={handleChange} />
            </div>

            <div className="su-field">
              <label className="su-label">Подтвердите пароль</label>
              <input className="su-input" type="password" name="confirmPassword" placeholder="Подтвердите пароль" value={form.confirmPassword} onChange={handleChange} />
            </div>

            <label className="policy-row">
              <input type="checkbox" name="acceptedPolicy" checked={form.acceptedPolicy} onChange={handleChange} />
              <span className="policy-text">
                Я прочитал и принял <span>Политику конфиденциальности</span> и <span>Условия</span>
              </span>
            </label>

            {error && <p className="su-error">{error}</p>}

            <button type="submit" className="su-btn" disabled={loading}>
              {loading ? 'Загрузка...' : 'Зарегистрироваться'}
            </button>

            <Link href="/sign-in" className="su-login-link">
              Уже есть аккаунт?
            </Link>

          </form>
        </div>
      </div>
    </>
  );
}

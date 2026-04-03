'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { signIn, saveToken } from '@/lib/api';

export default function SignInPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!username.trim() || !password.trim()) { setError('Заполните все поля'); return; }
    setLoading(true);
    try {
      const { accessToken } = await signIn(username, password);
      saveToken(accessToken);
      router.push('/dashboard');
    } catch (err: any) {
      if (err?.redirectTo === 'register') { router.push('/sign-up'); return; }
      setError(err?.message || 'Ошибка входа');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        .sign-in-bg {
          min-height: 100vh;
          background-image: url('/signIn-signUpbg.png');
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }
        .sign-in-bg::before {
          content: '';
          position: absolute;
          inset: 0;
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          background: rgba(0,0,0,0.15);
        }
        .card-wrapper {
          position: relative;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .icon-circle {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background: #111;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: -32px;
          z-index: 20;
          position: relative;
          box-shadow: 0 4px 20px rgba(0,0,0,0.4);
        }
        .glass-card {
          background: rgba(220,215,210,0.55);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border-radius: 20px;
          padding: 56px 40px 36px;
          width: 340px;
          display: flex;
          flex-direction: column;
          align-items: center;
          box-shadow: 0 8px 40px rgba(0,0,0,0.18);
          border: 1px solid rgba(255,255,255,0.35);
        }
        .card-title {
          font-size: 24px;
          font-weight: 700;
          color: #111;
          margin-bottom: 28px;
          font-family: var(--font-playfair), serif;
        }
        .field-group { width: 100%; margin-bottom: 18px; }
        .field-label {
          display: block;
          font-size: 13px;
          color: #555;
          margin-bottom: 4px;
          font-family: var(--font-montserrat), sans-serif;
        }
        .field-input {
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
        .field-input:focus { border-bottom-color: #111; }
        .forgot-link {
          font-size: 12px;
          color: #555;
          margin-top: -4px;
          margin-bottom: 20px;
          align-self: flex-start;
          cursor: pointer;
          font-family: var(--font-montserrat), sans-serif;
          background: none;
          border: none;
          padding: 0;
        }
        .forgot-link:hover { color: #111; }
        .error-text {
          color: #c0392b;
          font-size: 12px;
          margin-bottom: 10px;
          text-align: center;
          font-family: var(--font-montserrat), sans-serif;
        }
        .submit-btn {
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
        .submit-btn:hover { background: #2c2c2c; }
        .submit-btn:disabled { opacity: 0.55; cursor: not-allowed; }
        .register-link {
          font-size: 13px;
          color: #3b82f6;
          text-decoration: none;
          font-family: var(--font-montserrat), sans-serif;
        }
        .register-link:hover { text-decoration: underline; }
      `}</style>

      <div className="sign-in-bg">
        <div className="card-wrapper">

          <div className="icon-circle">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
              <path d="M7 2v20" />
              <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
            </svg>
          </div>

          <div className="glass-card">
            <h1 className="card-title">Вход в аккаунт</h1>

            <form onSubmit={handleSubmit} style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

              <div className="field-group">
                <label className="field-label">Ваше имя пользователя</label>
                <input
                  type="text"
                  className="field-input"
                  placeholder="Ваше имя пользователя"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label className="field-label">Пароль</label>
                <input
                  type="password"
                  className="field-input"
                  placeholder="Пароль"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button type="button" className="forgot-link">Забыли пароль?</button>

              {error && <p className="error-text">{error}</p>}

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? 'Загрузка...' : 'Вход в аккаунт'}
              </button>

              <Link href="/sign-up" className="register-link">
                Еще нет учетной записи?
              </Link>

            </form>
          </div>
        </div>
      </div>
    </>
  );
}

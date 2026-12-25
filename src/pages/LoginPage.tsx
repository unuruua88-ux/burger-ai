import React, { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';
import { useAuth } from '../contexts/AuthContext';
import { Mail, Lock, ChefHat, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { TextKey, useLang } from '../i18n';

const LoginPage: React.FC = () => {
  const { t } = useLang();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<TextKey | ''>('');
  const { currentUser } = useAuth();
  const location = useLocation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error: any) {
      setError(getErrorMessage(error.code));
    } finally {
      setLoading(false);
    }
  };

  const getErrorMessage = (code: string): TextKey => {
    switch (code) {
      case 'auth/invalid-credential':
      case 'auth/user-not-found':
      case 'auth/wrong-password':
        return 'Имэйл эсвэл нууц үг буруу байна';
      case 'auth/invalid-email':
        return 'Буруу имэйл хаяг';
      case 'auth/too-many-requests':
        return 'Хэт олон оролдлого. Түр хүлээнэ үү.';
      default:
        return 'Алдаа гарлаа. Дахин оролдоно уу.';
    }
  };

  // Нэвтэрсний дараа анх орох гэж байсан хуудас руу нь буцаана
  if (currentUser) {
    return <Navigate to={location.state?.from || '/'} replace />;
  }

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
            <ChefHat size={32} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">{t('Нэвтрэх')}</h1>
          <p className="text-white/80">{t('Таны дуртай бүргерүүд хүлээж байна!')}</p>
        </div>

        <div className="card p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="form-group">
              <label className="form-label">{t('Имэйл хаяг')}</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="email"
                  aria-label={t('Имэйл хаяг')}
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input pl-12"
                  placeholder="example@email.com"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">{t('Нууц үг')}</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  aria-label={t('Нууц үг')}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input pl-12 pr-12"
                  required
                />
                <button
                  type="button"
                  aria-label={t('Нууц үг харуулах')}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {t(error)}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="spinner mr-2"></div>
                  {t('Нэвтэрч байна...')}
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  {t('Нэвтрэх')}
                  <ArrowRight size={20} />
                </div>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              {t('Шинэ хэрэглэгч үү?')}{' '}
              <Link to="/register" state={location.state} className="text-primary-600 hover:text-primary-700 font-medium">
                {t('Бүртгүүлэх')}
              </Link>
            </p>
          </div>

          <div className="mt-4 text-center">
            <Link to="/" className="text-gray-500 hover:text-gray-700 text-sm">
              {t('← Нүүр хуудас руу буцах')}
            </Link>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-4 text-center text-white/80 text-xs">
          <div>
            <div className="bg-white/10 p-3 rounded-lg mb-2">🍔</div>
            <span>{t('Амттай бүргер')}</span>
          </div>
          <div>
            <div className="bg-white/10 p-3 rounded-lg mb-2">🚚</div>
            <span>{t('Хурдан хүргэлт')}</span>
          </div>
          <div>
            <div className="bg-white/10 p-3 rounded-lg mb-2">⭐</div>
            <span>{t('Чанартай үйлчилгээ')}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
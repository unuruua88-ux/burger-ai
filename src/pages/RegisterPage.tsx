import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { Mail, Lock, User, ChefHat, ArrowRight } from 'lucide-react';
import { TextKey, useLang } from '../i18n';

const RegisterPage: React.FC = () => {
  const { t } = useLang();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<TextKey | ''>('');
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validation
    if (password !== confirmPassword) {
      setError('Нууц үг таарахгүй байна');
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('Нууц үг хамгийн багадаа 6 тэмдэгт байх ёстой');
      setLoading(false);
      return;
    }

    try {
      // Firebase дээр хэрэглэгч үүсгэх
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      // Firestore дээр хэрэглэгчийн мэдээлэл хадгалах
      await setDoc(doc(db, 'users', userCredential.user.uid), {
        displayName: displayName || email.split('@')[0],
        email: email,
        role: 'customer',
        createdAt: new Date()
      });

      navigate(location.state?.from || '/', { replace: true });
    } catch (error: any) {
      setError(getErrorMessage(error.code));
    } finally {
      setLoading(false);
    }
  };

  const getErrorMessage = (code: string): TextKey => {
    switch (code) {
      case 'auth/email-already-in-use':
        return 'Энэ имэйл хаяг аль хэдийн бүртгэгдсэн байна';
      case 'auth/invalid-email':
        return 'Буруу имэйл хаяг';
      case 'auth/weak-password':
        return 'Нууц үг хэтэрхий энгийн байна';
      default:
        return 'Алдаа гарлаа. Дахин оролдоно уу.';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
            <ChefHat size={32} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">{t('Бүртгүүлэх')}</h1>
          <p className="text-white/80">{t('Амттай бүргерүүдийн ертөнцөд тавтай морилно уу!')}</p>
        </div>

        {/* Registration Form */}
        <div className="card p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Display Name */}
            <div className="form-group">
              <label className="form-label">{t('Нэр')}</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="form-input pl-12"
                  placeholder={t('Таны нэр')}
                />
              </div>
            </div>

            {/* Email */}
            <div className="form-group">
              <label className="form-label">{t('Имэйл хаяг')}</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input pl-12"
                  placeholder="example@email.com"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="form-group">
              <label className="form-label">{t('Нууц үг')}</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input pl-12"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div className="form-group">
              <label className="form-label">{t('Нууц үг баталгаажуулах')}</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="form-input pl-12"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {t(error)}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="spinner mr-2"></div>
                  {t('Бүртгүүлж байна...')}
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  {t('Бүртгүүлэх')}
                  <ArrowRight size={20} />
                </div>
              )}
            </button>
          </form>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              {t('Аль хэдийн бүртгэлтэй юу?')}{' '}
              <Link to="/login" state={location.state} className="text-primary-600 hover:text-primary-700 font-medium">
                {t('Нэвтрэх')}
              </Link>
            </p>
          </div>

          {/* Back to Home */}
          <div className="mt-4 text-center">
            <Link to="/" className="text-gray-500 hover:text-gray-700 text-sm">
              {t('← Нүүр хуудас руу буцах')}
            </Link>
          </div>
        </div>

        {/* Features */}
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

export default RegisterPage;

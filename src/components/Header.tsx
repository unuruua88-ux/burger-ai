import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import LanguageSwitch from './LanguageSwitch';
import { useLang } from '../i18n';

const Header: React.FC = () => {
  const { t } = useLang();
  const { currentUser, loading, logout } = useAuth();
  const { getTotalItems } = useCart();
  const navigate = useNavigate();

  const totalItems = getTotalItems();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Гарахад алдаа:', error);
    }
  };

  return (
    <header className="bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-y-3">
        <Link to="/" className="text-2xl font-bold hover:text-red-200 transition-colors">
          {t('🍔 Бүргер AI')}
        </Link>

        <nav className="order-last w-full md:order-none md:w-auto flex items-center space-x-4 md:space-x-6">
          <Link to="/" className="hover:text-red-200 transition-colors">{t('Нүүр')}</Link>
          <Link to="/menu" className="hover:text-red-200 transition-colors">{t('Цэс')}</Link>
          {currentUser && (
            <Link to="/orders" className="hover:text-red-200 transition-colors">{t('Захиалга')}</Link>
          )}
          {currentUser?.role === 'admin' && (
            <Link to="/admin" className="hover:text-red-200 transition-colors">{t('Админ')}</Link>
          )}
          <div className="!ml-auto md:!ml-6">
            <LanguageSwitch />
          </div>
        </nav>

        <div className="flex items-center space-x-4">
          <Link to="/cart" aria-label={t('Сагс')} className="relative bg-red-700 hover:bg-red-800 px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
            <ShoppingCart size={20} />
            <span className="hidden sm:inline">{t('Сагс')}</span>
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow-400 text-red-900 text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          {currentUser ? (
            <>
              <div className="flex items-center space-x-2">
                <User size={20} />
                <span className="hidden sm:inline">{currentUser.displayName || t('Хэрэглэгч')}</span>
              </div>

              <button onClick={handleLogout} className="bg-red-700 hover:bg-red-800 p-2 rounded-lg transition-colors" title={t('Гарах')} aria-label={t('Гарах')}>
                <LogOut size={16} />
              </button>
            </>
          ) : !loading && (
            <div className="flex items-center space-x-2">
              <Link to="/login" className="bg-white text-red-600 hover:bg-gray-100 px-4 py-2 rounded-lg transition-colors font-medium">
                {t('Нэвтрэх')}
              </Link>
              <Link to="/register" className="bg-red-700 hover:bg-red-800 hidden sm:block px-4 py-2 rounded-lg transition-colors font-medium">
                {t('Бүртгүүлэх')}
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;

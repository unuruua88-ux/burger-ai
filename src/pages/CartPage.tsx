import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Minus, Trash2, ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { useLang } from '../i18n';

const CartPage: React.FC = () => {
  const { t, money } = useLang();
  const { cartItems, updateQuantity, removeFromCart, getTotalPrice, clearCart } = useCart();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const handleProceedToCheckout = () => {
    if (!currentUser) {
      navigate('/login', { state: { from: '/checkout' } });
      return;
    }
    navigate('/checkout');
  };

  const handleClearCart = () => {
    if (window.confirm(t('Сагсыг хоослох уу?'))) {
      clearCart();
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center py-16">
            <ShoppingCart size={64} className="mx-auto text-gray-400 mb-4" />
            <h2 className="text-2xl font-semibold text-gray-600 mb-4">
              {t('Таны сагс хоосон байна')}
            </h2>
            <p className="text-gray-500 mb-8">
              {t('Амттай бүргерүүдээ сонгож захиалгаа эхлүүлээрэй!')}
            </p>
            <button
              onClick={() => navigate('/menu')}
              className="bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
            >
              {t('Цэс үзэх')}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            {t('🛒 Таны сагс')}
          </h1>
          <button
            onClick={handleClearCart}
            className="text-red-600 hover:text-red-800 flex items-center"
          >
            <Trash2 size={20} className="mr-1" />
            {t('Сагс хоослох')}
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Сагсны барааны жагсаалт */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div key={item.burger.id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">{item.burger.name}</h3>
                    <p className="text-gray-600 mb-3">
                      {t('Орцууд: {count} ширхэг', { count: item.burger.ingredients.length })}
                    </p>
                    <div className="text-lg font-semibold text-red-600">
                      {money(item.burger.totalPrice)}
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    {/* Тоо ширхэг өөрчлөх */}
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQuantity(item.burger.id, item.quantity - 1)}
                        aria-label={t('Хасах')}
                        className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="font-semibold min-w-[2rem] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.burger.id, item.quantity + 1)}
                        aria-label={t('Нэмэх')}
                        className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    {/* Устгах товч */}
                    <button
                      onClick={() => removeFromCart(item.burger.id)}
                      className="text-red-600 hover:text-red-800 p-2"
                      title={t('Сагсаас хасах')}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                {/* Нийт үнэ энэ бараанд */}
                <div className="mt-4 pt-4 border-t flex justify-between items-center">
                  <span className="text-gray-600">{t('Нийт:')}</span>
                  <span className="text-xl font-bold text-red-600">
                    {money(item.burger.totalPrice * item.quantity)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Захиалгын тойм */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
              <h3 className="text-xl font-semibold mb-4">{t('Захиалгын тойм')}</h3>
              
              <div className="space-y-3 mb-6">
                {cartItems.map((item) => (
                  <div key={item.burger.id} className="flex justify-between">
                    <span className="text-gray-600">
                      {item.burger.name} × {item.quantity}
                    </span>
                    <span className="font-semibold">
                      {money(item.burger.totalPrice * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between items-center text-xl font-bold">
                  <span>{t('Нийт үнэ:')}</span>
                  <span className="text-red-600">{money(getTotalPrice())}</span>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => navigate('/menu')}
                  className="w-full bg-gray-200 text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                >
                  {t('Цэс рүү буцах')}
                </button>
                
                <button
                  onClick={handleProceedToCheckout}
                  className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors disabled:opacity-50"
                >
                  {!currentUser ? t('Нэвтэрч захиалах') : t('Захиалах')}
                </button>
              </div>

              {!currentUser && (
                <p className="text-sm text-gray-600 text-center mt-3">
                  {t('Захиалга өгөхийн тулд нэвтрэх шаардлагатай')}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Clock, Truck, ChefHat, UserPlus, LogIn } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLang } from '../i18n';

const HomePage: React.FC = () => {
  const { t, money } = useLang();
  const { currentUser } = useAuth();

  return (
    <div className="min-h-screen">
      {/* Hero section */}
      <section className="relative bg-gradient-hero text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 py-24 relative z-10">
          <div className="text-center animate-fadeIn">
            <div className="mb-8">
              <ChefHat size={80} className="mx-auto text-white/80 mb-4" />
            </div>
            <h1 className="text-5xl md:text-7xl !leading-tight pb-2 font-bold mb-4 bg-gradient-to-r from-white to-secondary-200 bg-clip-text text-transparent">
              {t('Амттай Бүргерүүд')}
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-secondary-100 leading-relaxed">
              {t('🍔 Шинэхэн орцуудаас өөрийн дуртай бүргерээ бүтээж, хурдан захиалаарай!')} 
              <br />{t('Монгол хэлний хамгийн орчин үеийн захиалгын систем.')}
            </p>
            
            {/* Action buttons - conditional based on login status */}
            {currentUser ? (
              // Logged in user buttons
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  to="/menu"
                  className="btn btn-lg bg-gradient-secondary text-white px-8 py-4 rounded-xl flex items-center gap-3 hover-scale shadow-xl"
                >
                  <ChefHat size={24} />
                  {t('Захиалах эхлэх')}
                  <ArrowRight size={24} />
                </Link>
                <Link
                  to="/orders"
                  className="btn btn-lg btn-outline text-white border-white/30 px-8 py-4 rounded-xl flex items-center gap-3 hover-scale"
                >
                  {t('Миний захиалга')}
                </Link>
              </div>
            ) : (
              // Not logged in user buttons
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  to="/register"
                  className="btn btn-lg bg-gradient-secondary text-white px-8 py-4 rounded-xl flex items-center gap-3 hover-scale shadow-xl"
                >
                  <UserPlus size={24} />
                  {t('Бүртгүүлэх')}
                  <ArrowRight size={24} />
                </Link>
                <Link
                  to="/login"
                  className="btn btn-lg btn-outline text-white border-white/30 px-8 py-4 rounded-xl flex items-center gap-3 hover-scale"
                >
                  <LogIn size={24} />
                  {t('Нэвтрэх')}
                </Link>
              </div>
            )}

            {/* Info text for non-logged users */}
            {!currentUser && (
              <div className="mt-8 p-6 bg-white/10 backdrop-blur-sm rounded-xl max-w-2xl mx-auto">
                <p className="text-secondary-100 mb-4">
                  {t('✨ Захиалга өгөхийн тулд эхлээд бүртгүүлэх эсвэл нэвтрэх хэрэгтэй')}
                </p>
                <div className="flex items-center justify-center gap-6 text-sm text-white/80">
                  <span>{t('🍔 Өөрийн дуртай бүргер бүтээх')}</span>
                  <span>{t('📱 Захиалгын төлөв хянах')}</span>
                  <span>{t('🚚 Хүргэлт авах')}</span>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Animated background shapes */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full animate-bounce"></div>
          <div className="absolute top-40 right-20 w-20 h-20 bg-secondary-400/20 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-white/10 rounded-full animate-bounce" style={{ animationDelay: '2s' }}></div>
        </div>
      </section>

      {/* Онцлогууд */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fadeIn">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
              {t('Яагаад биднийг сонгох вэ?')}
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {t('Монголын хамгийн орчин үеийн бүргер захиалгын платформ')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card text-center p-8 animate-slideIn hover-shadow">
              <div className="bg-gradient-primary w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Star className="text-white" size={36} />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-gray-800">{t('Чанартай орц')}</h3>
              <p className="text-gray-600 leading-relaxed">
                {t('Шинэхэн, органик орцуудаас бэлтгэсэн амттай бүргерүүд. Бид чанарыг эрхэмлэдэг.')}
              </p>
            </div>

            <div className="card text-center p-8 animate-slideIn hover-shadow" style={{ animationDelay: '0.2s' }}>
              <div className="bg-gradient-secondary w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Clock className="text-white" size={36} />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-gray-800">{t('Хурдан үйлчилгээ')}</h3>
              <p className="text-gray-600 leading-relaxed">
                {t('15-20 минутын дотор таны захиалгыг бэлтгэнэ. Цаг хугацааг хэмнэнэ.')}
              </p>
            </div>

            <div className="card text-center p-8 animate-slideIn hover-shadow" style={{ animationDelay: '0.4s' }}>
              <div className="bg-gradient-primary w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Truck className="text-white" size={36} />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-gray-800">{t('Хүргэлтийн үйлчилгээ')}</h3>
              <p className="text-gray-600 leading-relaxed">
                {t('Улаанбаатар хотын хэмжээнд хурдан хүргэлт. Гэрт суугаад захиалаарай.')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Онцлох бүргерүүд */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            {t('Онцлох бүргерүүд')}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Классик бүргер */}
            <div className="bg-gray-50 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-yellow-400 to-red-500 flex items-center justify-center">
                <span className="text-6xl">🍔</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{t('Классик бүргер')}</h3>
                <p className="text-gray-600 mb-4">
                  {t('Үхрийн мах, салат, томоо, пияз, соус')}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-red-600">{money(8500)}</span>
                  <Link
                    to="/menu"
                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                  >
                    {t('Захиалах')}
                  </Link>
                </div>
              </div>
            </div>

            {/* Чиз бүргер */}
            <div className="bg-gray-50 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-yellow-300 to-orange-500 flex items-center justify-center">
                <span className="text-6xl">🧀</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{t('Чиз бүргер')}</h3>
                <p className="text-gray-600 mb-4">
                  {t('Үхрийн мах, хоёр давхар бяслаг, салат, соус')}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-red-600">{money(9800)}</span>
                  <Link
                    to="/menu"
                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                  >
                    {t('Захиалах')}
                  </Link>
                </div>
              </div>
            </div>

            {/* Ногоон бүргер */}
            <div className="bg-gray-50 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                <span className="text-6xl">🥗</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{t('Ногоон бүргер')}</h3>
                <p className="text-gray-600 mb-4">
                  {t('Ургамлын мах, салат, авокадо, томоо')}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-red-600">{money(7200)}</span>
                  <Link
                    to="/menu"
                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                  >
                    {t('Захиалах')}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="py-16 bg-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            {t('Өнөөдөр захиалаарай!')}
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            {t('Өөрийн дуртай орцуудаас бүргерээ бүтээж, амттай хоолоороо зугаацаарай.')}
          </p>
          <Link
            to="/menu"
            className="inline-flex items-center bg-yellow-500 text-red-900 px-8 py-4 rounded-lg text-xl font-semibold hover:bg-yellow-400 transition-colors"
          >
            {t('Одоо захиалах')}
            <ArrowRight className="ml-2" size={24} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

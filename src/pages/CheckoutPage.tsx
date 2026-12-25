import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { Order } from '../types';
import { MapPin, Phone, User } from 'lucide-react';
import { TextKey, useLang } from '../i18n';

const CheckoutPage: React.FC = () => {
  const { t, money } = useLang();
  const { cartItems, getTotalPrice, clearCart } = useCart();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    customerName: currentUser?.displayName || '',
    customerPhone: '',
    customerAddress: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, TextKey | ''>>({});

  const validateForm = () => {
    const newErrors: Record<string, TextKey> = {};
    
    if (!formData.customerName.trim()) {
      newErrors.customerName = 'Нэр оруулна уу';
    }
    
    if (!formData.customerPhone.trim()) {
      newErrors.customerPhone = 'Утасны дугаар оруулна уу';
    } else if (!/^\d{8}$/.test(formData.customerPhone.trim())) {
      newErrors.customerPhone = 'Утасны дугаар 8 оронтой байх ёстой';
    }
    
    if (!formData.customerAddress.trim()) {
      newErrors.customerAddress = 'Хаяг оруулна уу';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    if (!currentUser) {
      navigate('/login');
      return;
    }
    
    setLoading(true);
    
    try {
      const order: Omit<Order, 'id'> = {
        userId: currentUser.id,
        customerName: formData.customerName.trim(),
        customerPhone: formData.customerPhone.trim(),
        customerAddress: formData.customerAddress.trim(),
        burgers: cartItems,
        totalAmount: getTotalPrice(),
        status: 'pending',
        createdAt: new Date(),
        updatedAt: new Date(),
        notes: formData.notes.trim()
      };
      
      const docRef = await addDoc(collection(db, 'orders'), order);
      // Clear cart and redirect
      clearCart();
      navigate(`/order-success/${docRef.id}`, { replace: true });
      
    } catch (error) {
      console.error('Захиалга илгээхэд алдаа:', error);
      alert(t('Захиалга илгээхэд алдаа гарлаа. Дахин оролдоно уу.'));
      setLoading(false);
    }
  };

  // Сагс хоосон бол cart хуудас руу буцаана. Захиалга илгээж байх үед (loading)
  // сагс цэвэрлэгддэг тул амжилтын хуудас руу шилжихэд саад болохгүй.
  if (cartItems.length === 0 && !loading) {
    return <Navigate to="/cart" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          {t('📋 Захиалга баталгаажуулах')}
        </h1>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Хүргэлтийн мэдээлэл */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-6">{t('Хүргэлтийн мэдээлэл')}</h2>
            
            <form id="checkout-form" onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Нэр */}
              <div>
                <label htmlFor="customerName" className="block text-sm font-medium text-gray-700 mb-2">
                  <User className="inline mr-2" size={16} />
                  {t('Таны нэр *')}
                </label>
                <input
                  type="text"
                  id="customerName"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 ${
                    errors.customerName ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder={t('Өөрийн нэрээ оруулна уу')}
                />
                {errors.customerName && (
                  <p className="text-red-500 text-sm mt-1">{t(errors.customerName)}</p>
                )}
              </div>

              {/* Утас */}
              <div>
                <label htmlFor="customerPhone" className="block text-sm font-medium text-gray-700 mb-2">
                  <Phone className="inline mr-2" size={16} />
                  {t('Утасны дугаар *')}
                </label>
                <input
                  type="tel"
                  id="customerPhone"
                  name="customerPhone"
                  value={formData.customerPhone}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 ${
                    errors.customerPhone ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="99112233"
                  maxLength={8}
                />
                {errors.customerPhone && (
                  <p className="text-red-500 text-sm mt-1">{t(errors.customerPhone)}</p>
                )}
              </div>

              {/* Хаяг */}
              <div>
                <label htmlFor="customerAddress" className="block text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="inline mr-2" size={16} />
                  {t('Хүргэх хаяг *')}
                </label>
                <input
                  type="text"
                  id="customerAddress"
                  name="customerAddress"
                  value={formData.customerAddress}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 ${
                    errors.customerAddress ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder={t('Байр, гудамж, хороо, дүүрэг')}
                />
                {errors.customerAddress && (
                  <p className="text-red-500 text-sm mt-1">{t(errors.customerAddress)}</p>
                )}
              </div>

              {/* Нэмэлт мэдээлэл */}
              <div>
                <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
                  {t('Нэмэлт мэдээлэл')}
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  placeholder={t('Хүргэлтийн тухай нэмэлт заавар (давхар, орц гэх мэт)')}
                />
              </div>
            </form>
          </div>

          {/* Захиалгын тойм */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-6">{t('Захиалгын тойм')}</h2>
            
            <div className="space-y-4 mb-6">
              {cartItems.map((item) => (
                <div key={item.burger.id} className="flex justify-between items-start">
                  <div className="flex-1">
                    <h4 className="font-medium">{item.burger.name}</h4>
                    <p className="text-sm text-gray-600">
                      {money(item.burger.totalPrice)} × {item.quantity}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="font-semibold">
                      {money(item.burger.totalPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 mb-6">
              <div className="flex justify-between items-center text-xl font-bold">
                <span>{t('Нийт үнэ:')}</span>
                <span className="text-red-600">{money(getTotalPrice())}</span>
              </div>
              <p className="text-sm text-gray-600 mt-2">
                {t('Хүргэлтийн төлбөр: Үнэгүй')}
              </p>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => navigate('/cart')}
                className="w-full bg-gray-200 text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
              >
                {t('Сагс руу буцах')}
              </button>
              
              <button
                type="submit"
                form="checkout-form"
                disabled={loading}
                className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? t('Захиалж байна...') : t('Захиалга өгөх')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;

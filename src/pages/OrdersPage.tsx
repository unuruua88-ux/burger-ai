import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../contexts/AuthContext';
import { Order } from '../types';
import { Clock, CheckCircle, Truck, Package } from 'lucide-react';
import { formatDate, useLang } from '../i18n';

const OrdersPage: React.FC = () => {
  const { t, money } = useLang();
  const { currentUser } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!currentUser) {
        setLoading(false);
        return;
      }


      try {
        const q = query(
          collection(db, 'orders'),
          where('userId', '==', currentUser.id)
        );
        
        const querySnapshot = await getDocs(q);
        
        const ordersData = querySnapshot.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            ...data,
            createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : new Date(data.createdAt),
            updatedAt: data.updatedAt?.toDate ? data.updatedAt.toDate() : new Date(data.updatedAt)
          };
        }) as Order[];
        
        // Шинэ захиалга эхэндээ (query дотор orderBy хийвэл Firestore index шаардана)
        ordersData.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
        setOrders(ordersData);
      } catch (error) {
        console.error('Захиалгууд авахад алдаа:', error);
        setFailed(true);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [currentUser]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="text-yellow-500" size={20} />;
      case 'confirmed':
        return <CheckCircle className="text-blue-500" size={20} />;
      case 'preparing':
        return <Package className="text-orange-500" size={20} />;
      case 'ready':
      case 'delivered':
        return <Truck className="text-green-500" size={20} />;
      default:
        return <Clock className="text-gray-500" size={20} />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return t('Хүлээгдэж байна');
      case 'confirmed':
        return t('Баталгаажсан');
      case 'preparing':
        return t('Бэлтгэж байна');
      case 'ready':
        return t('Бэлэн болсон');
      case 'delivered':
        return t('Хүргэгдсэн');
      default:
        return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'preparing':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'ready':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'delivered':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-gray-600">{t('Захиалгууд ачааллаж байна...')}</p>
        </div>
      </div>
    );
  }

  if (failed) {
    return (
      <p role="alert" className="py-20 text-center text-red-600">
        {t('Захиалгууд татахад алдаа гарлаа. Дахин оролдоно уу.')}
      </p>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center py-16">
            <Package size={64} className="mx-auto text-gray-400 mb-4" />
            <h2 className="text-2xl font-semibold text-gray-600 mb-4">
              {t('Захиалга байхгүй байна')}
            </h2>
            <p className="text-gray-500 mb-8">
              {t('Та одоогоор ямар нэгэн захиалга өгөөгүй байна.')}
            </p>
            <Link
              to="/menu"
              className="inline-block bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
            >
              {t('Захиалга өгөх')}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          {t('📦 Миний захиалгууд')}
        </h1>

        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">
                    {t('Захиалга #')}{order.id.slice(-8)}
                  </h3>
                  <p className="text-gray-600">
                    {formatDate(order.createdAt)}
                  </p>
                </div>
                
                <div className={`px-3 py-1 rounded-full border text-sm font-medium flex items-center ${getStatusColor(order.status)}`}>
                  {getStatusIcon(order.status)}
                  <span className="ml-2">{getStatusText(order.status)}</span>
                </div>
              </div>

              {/* Захиалгын барааны жагсаалт */}
              <div className="mb-4">
                <h4 className="font-medium mb-2">{t('Захиалсан бүргерүүд:')}</h4>
                <div className="space-y-2">
                  {order.burgers.map((item, index) => (
                    <div key={index} className="flex justify-between items-center bg-gray-50 p-3 rounded">
                      <div>
                        <span className="font-medium">{item.burger.name}</span>
                        <span className="text-gray-600 ml-2">× {item.quantity}</span>
                      </div>
                      <span className="font-semibold">
                        {money(item.burger.totalPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Хүргэлтийн мэдээлэл */}
              <div className="bg-gray-50 p-4 rounded mb-4">
                <h4 className="font-medium mb-2">{t('Хүргэлтийн мэдээлэл:')}</h4>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p><strong>{t('Нэр:')}</strong> {order.customerName}</p>
                    <p><strong>{t('Утас:')}</strong> {order.customerPhone}</p>
                  </div>
                  <div>
                    <p><strong>{t('Хаяг:')}</strong> {order.customerAddress}</p>
                    {order.notes && <p><strong>{t('Тэмдэглэл:')}</strong> {order.notes}</p>}
                  </div>
                </div>
              </div>

              {/* Нийт үнэ */}
              <div className="flex justify-between items-center border-t pt-4">
                <span className="text-lg font-semibold">{t('Нийт үнэ:')}</span>
                <span className="text-xl font-bold text-red-600">
                  {money(order.totalAmount)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OrdersPage;

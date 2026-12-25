import React, { useState, useEffect } from 'react';
import { collection, query, orderBy, getDocs, doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { Order, OrderStatus } from '../types';
import { Clock, CheckCircle, Truck, Package, Eye } from 'lucide-react';
import { formatDate, useLang } from '../i18n';

const AdminPage: React.FC = () => {
  const { t, money } = useLang();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [updatingOrder, setUpdatingOrder] = useState<string | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const q = query(
        collection(db, 'orders'),
        orderBy('createdAt', 'desc')
      );
      
      const querySnapshot = await getDocs(q);
      const ordersData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt.toDate(),
        updatedAt: doc.data().updatedAt.toDate()
      })) as Order[];
      
      setOrders(ordersData);
    } catch (error) {
      console.error('Захиалгууд авахад алдаа:', error);
      setFailed(true);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId: string, newStatus: OrderStatus) => {
    setUpdatingOrder(orderId);
    try {
      await updateDoc(doc(db, 'orders', orderId), {
        status: newStatus,
        updatedAt: new Date()
      });
      
      setOrders(prevOrders =>
        prevOrders.map(order =>
          order.id === orderId
            ? { ...order, status: newStatus, updatedAt: new Date() }
            : order
        )
      );
      
      if (selectedOrder && selectedOrder.id === orderId) {
        setSelectedOrder(prev => prev ? { ...prev, status: newStatus } : null);
      }
    } catch (error) {
      console.error('Захиалгын төлөв шинэчлэхэд алдаа:', error);
      alert(t('Алдаа гарлаа. Дахин оролдоно уу.'));
    } finally {
      setUpdatingOrder(null);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="text-yellow-500" size={16} />;
      case 'confirmed':
        return <CheckCircle className="text-blue-500" size={16} />;
      case 'preparing':
        return <Package className="text-orange-500" size={16} />;
      case 'ready':
      case 'delivered':
        return <Truck className="text-green-500" size={16} />;
      default:
        return <Clock className="text-gray-500" size={16} />;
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

  const getNextStatus = (currentStatus: OrderStatus): OrderStatus | null => {
    switch (currentStatus) {
      case 'pending':
        return 'confirmed';
      case 'confirmed':
        return 'preparing';
      case 'preparing':
        return 'ready';
      case 'ready':
        return 'delivered';
      default:
        return null;
    }
  };

  const getNextStatusText = (currentStatus: OrderStatus): string => {
    const nextStatus = getNextStatus(currentStatus);
    return nextStatus ? getStatusText(nextStatus) : '';
  };

  if (failed) {
    return (
      <p role="alert" className="py-20 text-center text-red-600">
        {t('Захиалгууд татахад алдаа гарлаа. Дахин оролдоно уу.')}
      </p>
    );
  }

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

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            {t('⚙️ Захиалгын удирдлага')}
          </h1>
          <div className="text-sm text-gray-600">
            {t('Нийт захиалга: {count}', { count: orders.length })}
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-16">
            <Package size={64} className="mx-auto text-gray-400 mb-4" />
            <h2 className="text-2xl font-semibold text-gray-600 mb-4">
              {t('Захиалга байхгүй байна')}
            </h2>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Захиалгын жагсаалт */}
            <div className="lg:col-span-2 space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="bg-white rounded-lg shadow-md p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-semibold">
                        {t('Захиалга #')}{order.id.slice(-8)}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {formatDate(order.createdAt)}
                      </p>
                      <p className="text-sm font-medium">{order.customerName}</p>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <div className={`px-2 py-1 rounded-full border text-xs font-medium flex items-center ${getStatusColor(order.status)}`}>
                        {getStatusIcon(order.status)}
                        <span className="ml-1">{getStatusText(order.status)}</span>
                      </div>
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="p-1 text-gray-500 hover:text-gray-700"
                        title={t('Дэлгэрэнгүй үзэх')}
                      >
                        <Eye size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="mb-3">
                    <p className="text-sm text-gray-600">
                      {t('{count} бүргер', { count: order.burgers.reduce((sum, item) => sum + item.quantity, 0) })} • {money(order.totalAmount)}
                    </p>
                  </div>

                  {getNextStatus(order.status) && (
                    <button
                      onClick={() => updateOrderStatus(order.id, getNextStatus(order.status)!)}
                      disabled={updatingOrder === order.id}
                      className="bg-red-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-red-700 transition-colors disabled:opacity-50"
                    >
                      {updatingOrder === order.id 
                        ? t('Шинэчилж байна...') 
                        : t('{status} болгох', { status: getNextStatusText(order.status) })
                      }
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Дэлгэрэнгүй мэдээлэл */}
            <div className="lg:col-span-1">
              {selectedOrder ? (
                <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">{t('Захиалгын дэлгэрэнгүй')}</h3>
                    <button
                      onClick={() => setSelectedOrder(null)}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">{t('Захиалгын мэдээлэл:')}</h4>
                      <p className="text-sm text-gray-600">ID: #{selectedOrder.id.slice(-8)}</p>
                      <p className="text-sm text-gray-600">
                        {t('Огноо:')} {formatDate(selectedOrder.createdAt)}
                      </p>
                      <div className={`inline-block px-2 py-1 rounded-full border text-xs font-medium mt-2 ${getStatusColor(selectedOrder.status)}`}>
                        {getStatusText(selectedOrder.status)}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">{t('Захиалагч:')}</h4>
                      <p className="text-sm">{selectedOrder.customerName}</p>
                      <p className="text-sm text-gray-600">{selectedOrder.customerPhone}</p>
                      <p className="text-sm text-gray-600">{selectedOrder.customerAddress}</p>
                      {selectedOrder.notes && (
                        <p className="text-sm text-gray-600 mt-1">
                          <strong>{t('Тэмдэглэл:')}</strong> {selectedOrder.notes}
                        </p>
                      )}
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">{t('Захиалсан бүргерүүд:')}</h4>
                      <div className="space-y-2">
                        {selectedOrder.burgers.map((item, index) => (
                          <div key={index} className="bg-gray-50 p-2 rounded text-sm">
                            <div className="flex justify-between">
                              <span>{item.burger.name}</span>
                              <span>× {item.quantity}</span>
                            </div>
                            <div className="text-gray-600 text-xs">
                              {money(item.burger.totalPrice)} × {item.quantity} = {money(item.burger.totalPrice * item.quantity)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <div className="flex justify-between font-semibold">
                        <span>{t('Нийт үнэ:')}</span>
                        <span className="text-red-600">{money(selectedOrder.totalAmount)}</span>
                      </div>
                    </div>

                    {getNextStatus(selectedOrder.status) && (
                      <button
                        onClick={() => updateOrderStatus(selectedOrder.id, getNextStatus(selectedOrder.status)!)}
                        disabled={updatingOrder === selectedOrder.id}
                        className="w-full bg-red-600 text-white px-4 py-2 rounded font-medium hover:bg-red-700 transition-colors disabled:opacity-50"
                      >
                        {updatingOrder === selectedOrder.id 
                          ? t('Шинэчилж байна...') 
                          : t('{status} болгох', { status: getNextStatusText(selectedOrder.status) })
                        }
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow-md p-6 text-center text-gray-500">
                  <Eye size={48} className="mx-auto mb-4 text-gray-300" />
                  <p>{t('Захиалгыг сонгоод дэлгэрэнгүй мэдээлэл үзнэ үү')}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPage;

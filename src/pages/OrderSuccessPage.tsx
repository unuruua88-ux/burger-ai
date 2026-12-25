import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle, Home, Package } from 'lucide-react';
import { useLang } from '../i18n';

const OrderSuccessPage: React.FC = () => {
  const { t } = useLang();
  const { orderId } = useParams<{ orderId: string }>();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full text-center">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="mb-6">
            <CheckCircle size={64} className="mx-auto text-green-500 mb-4" />
            <h1 className="text-2xl font-bold text-gray-800 mb-2">
              {t('Захиалга амжилттай!')}
            </h1>
            <p className="text-gray-600">
              {t('Таны захиалгыг хүлээн авлаа. Удахгүй холбогдох болно.')}
            </p>
          </div>

          {orderId && (
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-600 mb-1">{t('Захиалгын дугаар:')}</p>
              <p className="font-mono text-lg font-semibold">#{orderId.slice(-8)}</p>
            </div>
          )}

          <div className="space-y-3">
            <Link
              to="/orders"
              className="w-full bg-red-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center justify-center"
            >
              <Package className="mr-2" size={20} />
              {t('Миний захиалгууд')}
            </Link>
            
            <Link
              to="/"
              className="w-full bg-gray-200 text-gray-800 py-3 px-6 rounded-lg font-semibold hover:bg-gray-300 transition-colors flex items-center justify-center"
            >
              <Home className="mr-2" size={20} />
              {t('Нүүр хуудас')}
            </Link>
          </div>

          <div className="mt-6 text-sm text-gray-500">
            <p>{t('Захиалгын талаар асуулт байвал 99-11-22-33 утсаар холбогдоно уу.')}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;

import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLang } from '../i18n';

const ProtectedRoute: React.FC<{ adminOnly?: boolean }> = ({ adminOnly = false }) => {
  const { t } = useLang();
  const { currentUser, loading } = useAuth();
  const location = useLocation();

  if (loading) return <p className="py-20 text-center text-gray-500">{t('Ачаалж байна...')}</p>;
  if (!currentUser) return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  if (adminOnly && currentUser.role !== 'admin') {
    return <p className="py-20 text-center text-gray-600">{t('Танд админ эрх байхгүй байна.')}</p>;
  }
  return <Outlet />;
};

export default ProtectedRoute;

import React from 'react';
import { useLang } from '../i18n';

const FirebaseNotice: React.FC = () => {
  const { t } = useLang();

  return (
    <p className="bg-yellow-100 px-4 py-2 text-center text-sm text-yellow-900">
      {t('Firebase тохируулаагүй байна. .env.example-ийг .env нэрээр хуулж бөглөөд npm start-ийг дахин ажиллуулна уу.')}
    </p>
  );
};

export default FirebaseNotice;

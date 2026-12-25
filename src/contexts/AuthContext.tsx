import React, { createContext, useContext, useEffect, useState } from 'react';
import { User as FirebaseUser, onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, onSnapshot, DocumentData } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { User } from '../types';

interface AuthContextType {
  currentUser: User | null;
  loading: boolean;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  currentUser: null,
  loading: true,
  logout: async () => {}
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let stopProfile = () => {};

    const stopAuth = onAuthStateChanged(auth, (firebaseUser: FirebaseUser | null) => {
      stopProfile();
      stopProfile = () => {};

      if (!firebaseUser) {
        setCurrentUser(null);
        setLoading(false);
        return;
      }

      const toUser = (data: DocumentData = {}): User => ({
        id: firebaseUser.uid,
        email: firebaseUser.email || '',
        displayName: data.displayName || firebaseUser.displayName || '',
        role: data.role || 'customer'
      });

      // Мэдээллийг шууд сонсоно: бүртгэлийн дараа нэр, эрх өөрчлөгдөхөд role шинэчлэгдэнэ
      setLoading(true);
      stopProfile = onSnapshot(
        doc(db, 'users', firebaseUser.uid),
        (userDoc) => {
          setCurrentUser(toUser(userDoc.data()));
          setLoading(false);
        },
        (error) => {
          console.error('Хэрэглэгчийн мэдээлэл авахад алдаа:', error);
          setCurrentUser(toUser());
          setLoading(false);
        }
      );
    });

    return () => {
      stopProfile();
      stopAuth();
    };
  }, []);

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Гарахад алдаа:', error);
    }
  };

  const value = {
    currentUser,
    loading,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

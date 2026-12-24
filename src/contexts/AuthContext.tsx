import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  googleProvider,
  testConnection,
} from '../lib/firebase';

interface AuthContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  checkingRole: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingRole, setCheckingRole] = useState(false);

  useEffect(() => {
    void testConnection();
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser) {
        setIsAdmin(false);
        setAuthReady(true);
        return;
      }

      setCheckingRole(true);
      try {
        // Sync user profile record (best-effort)
        const userRef = doc(db, 'users', nextUser.uid);
        const existingSnap = await getDoc(userRef).catch(() => null);
        if (nextUser.emailVerified && nextUser.email) {
          if (!existingSnap || !existingSnap.exists()) {
            await setDoc(userRef, {
              uid: nextUser.uid,
              email: nextUser.email.slice(0, 180),
              displayName: (nextUser.displayName || '').slice(0, 120),
              photoURL: (nextUser.photoURL || '').slice(0, 500),
              createdAt: serverTimestamp(),
              lastLoginAt: serverTimestamp(),
            }).catch(() => {});
          } else {
            await setDoc(
              userRef,
              {
                uid: nextUser.uid,
                email: nextUser.email.slice(0, 180),
                displayName: (nextUser.displayName || '').slice(0, 120),
                photoURL: (nextUser.photoURL || '').slice(0, 500),
                createdAt: existingSnap.data().createdAt,
                lastLoginAt: serverTimestamp(),
              },
              { merge: true }
            ).catch(() => {});
          }
        }

        const isBootstrapped =
          nextUser.emailVerified && nextUser.email === BOOTSTRAPPED_ADMIN_EMAIL;
        if (isBootstrapped) {
          setIsAdmin(true);
        } else if (nextUser.emailVerified) {
          const adminSnap = await getDoc(doc(db, 'admins', nextUser.uid)).catch(() => null);
          setIsAdmin(Boolean(adminSnap?.exists()));
        } else {
          setIsAdmin(false);
        }
      } finally {
        setCheckingRole(false);
        setAuthReady(true);
      }
    });
    return () => unsub();
  }, []);

  const signInWithGoogle = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
  }, []);

  const signOut = useCallback(async () => {
    await firebaseSignOut(auth);
    setIsAdmin(false);
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, authReady, isAdmin, checkingRole, signInWithGoogle, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}

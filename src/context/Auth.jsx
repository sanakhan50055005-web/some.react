import { useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, firestore } from '../config/firebase';
import AuthContext from './AuthContext';

const toAppUser = (firebaseUser) => ({
  uid: firebaseUser.uid,
  email: firebaseUser.email ?? '',
  name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'there',
});

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAppLoading, setIsAppLoading] = useState(true);

  useEffect(() => onAuthStateChanged(
    auth,
    (firebaseUser) => {
      if (firebaseUser) {
        setUser(toAppUser(firebaseUser));
      } else {
        setUser(null);
      }
      setIsAppLoading(false);
    },
    (error) => { 
      console.error('Unable to restore the Firebase session.', error);
      setIsAppLoading(false);
    },
  ), []);

  const handleRegister = async ({ name, email, password }) => {
    const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
    const displayName = name.trim();
    if (displayName) {
      await updateProfile(credential.user, { displayName });
    }
    setUser(toAppUser(credential.user));

    try {
      await setDoc(doc(firestore, 'users', credential.user.uid), {
        uid: credential.user.uid,
        name: displayName,
        email: credential.user.email ?? email.trim(),
      });
    } catch (error) {
      console.error('Account created, but unable to save its Firestore profile.', error);
      throw new Error('Your account was created, but its profile could not be saved. Check your Firestore rules.');
    }

    return credential.user;
  };

  const handleLogin = async ({ email, password }) => {
    const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
    setUser(toAppUser(credential.user));
    return credential.user;
  };

  const handleLogout = () => signOut(auth);

  return (
    <AuthContext.Provider
      value={{
        isAuth: Boolean(user),
        user: user ?? {},
        isAppLoading,
        handleRegister,
        handleLogin,
        handleLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

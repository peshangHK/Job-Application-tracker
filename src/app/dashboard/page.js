'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from "../../firebase/firebaseConfig";
import MainPage from '../../components/MainPage';
import styles from "./Dashboard.module.css";

export default function Dashboard() {

  const router = useRouter();
  const [user, setUser] = useState(null);

  const handleSignOut = async () => {
    await signOut(auth);
    router.push('/login');
  };

  const handleSwitchUser = async () => {
    await signOut(auth);
    router.push('/login'); 
  };
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        setUser(null);
      } else {
        setUser(currentUser);
      }
    });
    
    return () => unsubscribe();
  }, [router]);

  return (
    <>
      <div className={styles.container}>
        <h1>Welcome, {"current" || 'User'}!</h1>
        <div className={styles.btncontainer}>
          {user && <>
            <button onClick={handleSwitchUser} className={styles.btn}>
              Switch User</button>
            <button onClick={handleSignOut} className={styles.btn}>
              Sign Out</button>
          </>
          }
        </div>
      </div>
      <Suspense fallback={<div>Loading...</div>}>
        <MainPage />
      </Suspense>
    </>
  );
}
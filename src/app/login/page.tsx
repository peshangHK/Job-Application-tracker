
"use client";

import React from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../../firebase/firebaseConfig";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FirebaseError } from 'firebase/app';
import classes from "./Login.module.css";

const login: React.FC = () => {

const router = useRouter();
const [error, setError] = useState<FirebaseError | null | string>(null);

const handleLogin = async () => {

  try {
      const result = await signInWithPopup(auth, provider);
    const user = result.user;     
    router.push('/dashboard'); 

  } catch (err) {
      if (err instanceof FirebaseError) {
        setError(err);
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred');
      }
  }
}

return (
  <div className={classes.imageContainer}>
  <div className={classes.container}>
      <h1 className={classes.text}>Welcome to Job Application Tracker</h1>
      <p>This App help you to create a remider for whose, 
      who are seeking for jobs. it helps you to save your infomation about the 
      jobs you applied for.
      </p>
    <button className={classes.loginBtn}
      onClick={handleLogin}>
      Sign in with Google
    </button>
    {error && <p className={classes.errorMess}>
      {typeof error === 'string' ? error : error?.message}  
      </p>
    }
  </div>
  </div>
);
};

export default login;

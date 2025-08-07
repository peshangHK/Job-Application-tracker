'use client';
import { signOut } from 'firebase/auth';
import { useAuth } from '../hooks/useAuth';
import { auth } from '../firebase/firebaseConfig';
import { useRouter } from 'next/navigation';
import classes from "./Navbar.module.css";
import btnStyle from "../app/dashboard/Dashboard.module.css"; 
const Navbar = () => {
  const user = useAuth();
  const router = useRouter();
  return (
    <nav className={classes.navCont}>
      <div onClick={() => router.push('/')} 
      style={{ cursor: 'pointer', fontWeight: 'bold' }} >
        Job Tracker
      </div>
      {user && (
        <div className={classes.elements}>
          <span><strong>Email:</strong> {user.email}</span>
        </div>
      ) }
    </nav>
  );
};

export default Navbar;

import { db } from './firebaseConfig';
import { collection, addDoc, getDocs, query, where } from 'firebase/firestore';
import { Job } from '../types';

export const addJob = async (uid: string, jobData: Omit<Job, 'id'>) => {
  try {
    const docRef = await addDoc(collection(db, 'jobs'), {
      ...jobData,
      userId: uid,
      createdAt: new Date(),
    });
    return docRef.id;
  } catch (error) {
    throw new Error("Failed to add job: " + error);
  }
};

export const getJobsForUser = async (uid: string): Promise<Job[]> => {
  const q = query(collection(db, 'jobs'), where('userId', '==', uid));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...(doc.data() as Omit<Job, 'id'>),
  }));
};

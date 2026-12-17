import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyB-ubsBSWBDbO_gH_yjrP6_9NlJLsICTCk',
  authDomain: 'tech-cafe-7b937.firebaseapp.com',
  projectId: 'tech-cafe-7b937',
  storageBucket: 'tech-cafe-7b937.firebasestorage.app',
  messagingSenderId: '490955533363',
  appId: '1:490955533363:web:8c71a1e14eeed339438746',
  measurementId: 'G-CCRW8H7MMB',
};

export const firebaseApp = initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);
export const db = getFirestore(firebaseApp);

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyB-ubsSWBDb0_gH_yjrP6_9NLJsICtck',
  authDomain: 'tech-cafe-7b937.firebaseapp.com',
  projectId: 'tech-cafe-7b937',
  storageBucket: 'tech-cafe-7b937.firebasestorage.app',
  messagingSenderId: '490955533633',
  appId: '1:490955533633:web:8c71ae14eed339438746',
  measurementId: 'G-CCRW8H7MM',
};

export const firebaseApp = initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);

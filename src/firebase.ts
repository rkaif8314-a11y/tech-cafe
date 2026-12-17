import { initializeApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: 'AIzaSyBLc89TJFHdcaeYSDDKFy4wWePGxI7SJnU',
  authDomain: 'tech-cafe-12bc5.firebaseapp.com',
  projectId: 'tech-cafe-12bc5',
  storageBucket: 'tech-cafe-12bc5.firebasestorage.app',
  messagingSenderId: '182078855693',
  appId: '1:182078855693:web:2cac4d0d2f8c29612ed344',
};

export const firebaseApp = initializeApp(firebaseConfig);

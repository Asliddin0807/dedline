import { initializeApp } from 'firebase/app';

import { getAuth } from 'firebase/auth';

import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyAwaZjP9Bhrr_NC7KaUB27Ohg1XJpNh5KA',
  authDomain: 'dedline-fa795.firebaseapp.com',
  databaseURL: 'https://dedline-fa795-default-rtdb.firebaseio.com',
  projectId: 'dedline-fa795',
  storageBucket: 'dedline-fa795.firebasestorage.app',
  messagingSenderId: '400693939116',
  appId: '1:400693939116:web:57a7579f2b0a24e5c08809',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

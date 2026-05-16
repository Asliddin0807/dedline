import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from 'firebase/auth';
import { auth, db } from '.././firebase/data';
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
} from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserData } from '../hooks/useUser';

type Auth = {
  email: string;
  password: string;
  fullName: string;
  phone: string;
};

export const AuthService = {
  signUp: async ({ email, password, fullName, phone }: Auth) => {
    try {
      const response = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );

      await addDoc(collection(db, 'users'), {
        uid: response.user.uid,
        email,
        fullName,
        phone,
      });

      await AsyncStorage.setItem('userId', response.user.uid);
      return { message: 'Success!', status: '200' };
    } catch (error) {
      return {
        message: 'Iltimos email va parolingizni qayta tering!',
        status: '400',
      };
    }
  },

  signIn: async (email: string, password: string) => {
    if (!email || !password) {
      return { message: 'Xatolik yuz berdi!' };
    }

    try {
      const response = await signInWithEmailAndPassword(auth, email, password);
      await AsyncStorage.setItem('userId', response.user.uid);

      return { message: 'Success!', status: '200' };
    } catch (error) {
      return { message: 'Error!', status: '400' };
    }
  },

  getUser: async () => {
    try {
      const userId = await AsyncStorage.getItem('userId');

      if (!userId) {
        return null;
      }

      const q = query(collection(db, 'users'), where('uid', '==', userId));

      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        const userData = querySnapshot.docs[0]?.data();
        return {
          data: userData,
          status: '200',
        };
      }

      return {
        message: 'User topilmadi',
        status: '404',
      };
    } catch (error) {
      console.log(error);

      return {
        status: '400',
      };
    }
  },
};

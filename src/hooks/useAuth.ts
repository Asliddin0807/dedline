import { create } from 'zustand';

type AuthState = {
  email: string;
  password: string;
  fullName: string;
  phone: string;
  setEmail: (email: string) => void;
  setPassword: (password: string) => void;
  setFullname: (fullName: string) => void;
  setPhone: (phone: string) => void;
  reset: () => void;
};

export const useAuth = create<AuthState>(set => ({
  email: '',
  password: '',
  fullName: '',
  phone: '',

  setEmail: email =>
    set({
      email,
    }),

  setPassword: password =>
    set({
      password,
    }),

  setFullname: fullName =>
    set({
      fullName,
    }),

  setPhone: phone =>
    set({
      phone,
    }),

  reset: () => {
    set({
      email: '',
      password: '',
      fullName: '',
      phone: '',
    });
  },
}));

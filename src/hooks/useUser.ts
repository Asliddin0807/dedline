import { create } from 'zustand';

export type UserData = {
  email: string;
  phone: string;
  fullName: string;
};

type UserStore = {
  user: UserData | null;

  setUser: (user: UserData) => void;

  clearUser: () => void;
};

export const useUser = create<UserStore>(set => ({
  user: null,

  setUser: user =>
    set({
      user,
    }),

  clearUser: () =>
    set({
      user: null,
    }),
}));

import { create } from 'zustand';

type OnboardState = {
  view: boolean;
  setView: (view: boolean) => void;
};

export const useOnboard = create<OnboardState>(set => ({
  view: true,
  setView: view => {
    set({
      view,
    });
  },
}));

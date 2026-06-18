import { create } from 'zustand';
import { IUser } from '@api/ApiType';
import MMKVStorage from '@lib/MMKVStorage';

type IState = {
  user: IUser | null;
  token: any;
  fullName: string;
  setUser: (user: IUser) => void;
  setToken: (token: any) => void;
  updateUser: (user: IUser) => void;
  clear: () => void;
};
const initialState = {
  user: null,
  token: null,
  fullName: '',
};

export const useUser = create<IState>((set, get) => ({
  ...initialState,
  setUser(user: IUser) {
    set({
      user,
      fullName: `${user?.lastName || ''} ${user?.firstName || ''}`
    });
  },

  setToken(token: any) {
    set({ token });
    MMKVStorage.setKey('@ACCESS_TOKEN', token);
  },

  updateUser(user: IUser) {
    set((state) => ({
      user: { ...state.user, ...user },
    }));
  },
  clear() {
    set(initialState);
  },

}));

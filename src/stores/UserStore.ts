import { create } from 'zustand';
import { TAccountUser } from '~/types/user.types';

type UserStore = {
  user: TAccountUser | null;
  setUser: (user: TAccountUser | null) => void;
  hasAccess: (permission: string) => boolean;
};

const store = create<UserStore>((set, get) => ({
  user: null,
  setUser: user => set({ user }),
  hasAccess: permission => {
    const user = get().user;
    if (!user || user?.access?.length === 0) return false;
    return user.access.includes(permission);
  },
}));

export const useUserStore = store;

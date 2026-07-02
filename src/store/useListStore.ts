import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Platform, UserProfileSummary } from "@/types";

export interface SelectedProfile extends UserProfileSummary {
  platform: Platform;
  addedAt: number;
}

interface ListState {
  selected: SelectedProfile[];
  addProfile: (profile: UserProfileSummary, platform: Platform) => void;
  removeProfile: (userId: string) => void;
  toggleProfile: (profile: UserProfileSummary, platform: Platform) => void;
  isSelected: (userId: string) => boolean;
  clearAll: () => void;
}

export const useListStore = create<ListState>()(
  persist(
    (set, get) => ({
      selected: [],

      addProfile: (profile, platform) => {
        if (get().isSelected(profile.user_id)) return;
        set((state) => ({
          selected: [
            ...state.selected,
            { ...profile, platform, addedAt: Date.now() },
          ],
        }));
      },

      removeProfile: (userId) => {
        set((state) => ({
          selected: state.selected.filter((p) => p.user_id !== userId),
        }));
      },

      toggleProfile: (profile, platform) => {
        const { isSelected, addProfile, removeProfile } = get();
        if (isSelected(profile.user_id)) {
          removeProfile(profile.user_id);
        } else {
          addProfile(profile, platform);
        }
      },

      isSelected: (userId) => get().selected.some((p) => p.user_id === userId),

      clearAll: () => set({ selected: [] }),
    }),
    {
      name: "wobb-selected-profiles", // localStorage key
      version: 1,
    }
  )
);

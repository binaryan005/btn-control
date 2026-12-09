import { create } from "zustand";

interface PreferencesState {
  emailNotifications: boolean;
  setEmailNotifications: (enabled: boolean) => void;
}

export const usePreferencesStore = create<PreferencesState>((set) => ({
  emailNotifications: true,
  setEmailNotifications: (emailNotifications) => set({ emailNotifications }),
}));

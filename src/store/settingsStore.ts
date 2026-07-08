import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';

const ANTHROPIC_KEY = 'roomvision.anthropicApiKey';

interface SettingsState {
  anthropicApiKey: string | null;
  hydrated: boolean;
  hydrate: () => Promise<void>;
  setAnthropicApiKey: (key: string | null) => Promise<void>;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  anthropicApiKey: null,
  hydrated: false,
  hydrate: async () => {
    const anthropicApiKey = await SecureStore.getItemAsync(ANTHROPIC_KEY).catch(() => null);
    set({ anthropicApiKey, hydrated: true });
  },
  setAnthropicApiKey: async (key) => {
    if (key) await SecureStore.setItemAsync(ANTHROPIC_KEY, key);
    else await SecureStore.deleteItemAsync(ANTHROPIC_KEY);
    set({ anthropicApiKey: key });
  },
}));

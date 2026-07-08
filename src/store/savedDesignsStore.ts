import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { SavedDesign } from '@/types/design';

const STORAGE_KEY = 'roomvision.savedDesigns.v1';

interface SavedDesignsState {
  designs: SavedDesign[];
  hydrated: boolean;
  hydrate: () => Promise<void>;
  save: (design: SavedDesign) => Promise<void>;
  remove: (id: string) => Promise<void>;
  isSaved: (optionId: string) => boolean;
}

async function persist(designs: SavedDesign[]) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(designs));
}

export const useSavedDesignsStore = create<SavedDesignsState>((set, get) => ({
  designs: [],
  hydrated: false,
  hydrate: async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      const designs: SavedDesign[] = raw ? JSON.parse(raw) : [];
      set({ designs, hydrated: true });
    } catch {
      set({ designs: [], hydrated: true });
    }
  },
  save: async (design) => {
    const next = [design, ...get().designs.filter((d) => d.id !== design.id)];
    set({ designs: next });
    await persist(next);
  },
  remove: async (id) => {
    const next = get().designs.filter((d) => d.id !== id);
    set({ designs: next });
    await persist(next);
  },
  isSaved: (optionId) => get().designs.some((d) => d.option.id === optionId),
}));

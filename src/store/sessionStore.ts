import { create } from 'zustand';
import type { DesignAnalysisResult, RoomType } from '@/types/design';

interface SessionState {
  photoUri: string | null;
  roomType: RoomType | null;
  selectedStyleIds: string[];
  analysis: DesignAnalysisResult | null;
  error: string | null;
  setPhoto: (uri: string) => void;
  setRoomType: (roomType: RoomType) => void;
  toggleStyle: (styleId: string) => void;
  setAnalysis: (analysis: DesignAnalysisResult | null) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

const initial = {
  photoUri: null,
  roomType: null,
  selectedStyleIds: [],
  analysis: null,
  error: null,
};

export const useSessionStore = create<SessionState>((set, get) => ({
  ...initial,
  setPhoto: (uri) => set({ photoUri: uri, analysis: null, error: null }),
  setRoomType: (roomType) => set({ roomType }),
  toggleStyle: (styleId) => {
    const current = get().selectedStyleIds;
    const exists = current.includes(styleId);
    if (exists) {
      set({ selectedStyleIds: current.filter((s) => s !== styleId) });
    } else if (current.length < 3) {
      set({ selectedStyleIds: [...current, styleId] });
    }
  },
  setAnalysis: (analysis) => set({ analysis }),
  setError: (error) => set({ error }),
  reset: () => set({ ...initial }),
}));

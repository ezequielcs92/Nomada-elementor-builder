/**
 * Zustand store for wizard state and UI
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { WizardState, Section } from '@/types';

export interface AppStore extends WizardState {
  setUrl: (_url: string) => void;
  setSections: (_sections: Section[]) => void;
  setModel: (_model: string) => void;
  setTemperature: (_temp: number) => void;
  setResponsive: (_val: boolean) => void;
  setAnimations: (_val: boolean) => void;
  setMotion: (_val: boolean) => void;
  setGlobalColors: (_val: boolean) => void;
  setApiKey: (_model: string, _key: string) => void;
  setResult: (_result: string) => void;
  reset: () => void;
}

const initialState: WizardState = {
  url: '',
  sections: [],
  model: 'claude-haiku-4.5',
  temperature: 0.7,
  responsive: true,
  animations: false,
  motion: false,
  globalColors: true,
  customApiKeys: {},
};

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      ...initialState,

      setUrl: (url: string) => set({ url }),
      setSections: (sections: Section[]) => set({ sections }),
      setModel: (model: string) => set({ model }),
      setTemperature: (temperature: number) => set({ temperature }),
      setResponsive: (responsive: boolean) => set({ responsive }),
      setAnimations: (animations: boolean) => set({ animations }),
      setMotion: (motion: boolean) => set({ motion }),
      setGlobalColors: (globalColors: boolean) => set({ globalColors }),
      setApiKey: (_model: string, key: string) =>
        set((state) => ({
          customApiKeys: { ...state.customApiKeys, [_model]: key },
        })),
      setResult: (result: string) => set({ result, generatedAt: new Date() }),
      reset: () => set(initialState),
    }),
    {
      name: 'nomada-builder-store',
    }
  )
);

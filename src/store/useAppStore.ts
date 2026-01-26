import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppState {
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  dashboardLayout: string[];
  setDashboardLayout: (layout: string[]) => void;
  isEditMode: boolean;
  setIsEditMode: (isEditMode: boolean) => void;
}

const DEFAULT_LAYOUT = ['revenue', 'users', 'sales', 'active', 'overview', 'recent_sales'];

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: 'dark',
      setTheme: (theme) => {
        set({ theme });
        if (theme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      },
      toggleTheme: () => {
        set((state) => {
          const newTheme = state.theme === 'light' ? 'dark' : 'light';
          if (newTheme === 'dark') {
            document.documentElement.classList.add('dark');
          } else {
            document.documentElement.classList.remove('dark');
          }
          return { theme: newTheme };
        });
      },
      isLoading: false,
      setIsLoading: (isLoading) => set({ isLoading }),
      dashboardLayout: DEFAULT_LAYOUT,
      setDashboardLayout: (layout) => set({ dashboardLayout: layout }),
      isEditMode: false,
      setIsEditMode: (isEditMode) => set({ isEditMode }),
    }),
    {
      name: 'app-storage',
    }
  )
);

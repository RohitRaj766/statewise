'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { User, AuthState } from '@/types';
import { LOCAL_STORAGE_KEYS } from '@/constants';
import { generateId } from '@/lib/utils';

interface AuthActions {
  signIn: (email: string, password: string, rememberMe?: boolean) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signOut: () => void;
  setLoading: (loading: boolean) => void;
}

type AuthStore = AuthState & AuthActions;

// Simulate network latency for realistic UX
const simulateDelay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// ─── Helpers ─────────────────────────────────────────────────────────────────

function saveUserToStorage(user: User): void {
  localStorage.setItem(LOCAL_STORAGE_KEYS.USER, JSON.stringify(user));
}

function clearUserFromStorage(): void {
  // Remove the explicit user key
  localStorage.removeItem(LOCAL_STORAGE_KEYS.USER);
  // Also remove the Zustand persisted auth key so state is fully cleared
  localStorage.removeItem('statewise-auth');
}

function loadUserFromStorage(): User | null {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.USER);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

// ─── Store ───────────────────────────────────────────────────────────────────

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      // ── Sign In ────────────────────────────────────────────────────────────
      signIn: async (email: string, _password: string, _rememberMe = false) => {
        set({ isLoading: true });

        try {
          await simulateDelay(1200);

          // Reuse an existing stored user if the email matches, otherwise create one
          const stored = loadUserFromStorage();
          const user: User =
            stored?.email === email
              ? stored
              : {
                  id: generateId(),
                  name: email
                    .split('@')[0]
                    .replace(/[._-]+/g, ' ')
                    .replace(/\b\w/g, (c) => c.toUpperCase()),
                  email,
                  createdAt: new Date().toISOString(),
                };

          // Always persist — user should remain logged in across refreshes
          saveUserToStorage(user);

          set({ user, isAuthenticated: true, isLoading: false });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      // ── Sign Up ────────────────────────────────────────────────────────────
      signUp: async (name: string, email: string, _password: string) => {
        set({ isLoading: true });

        try {
          await simulateDelay(1500);

          const user: User = {
            id: generateId(),
            name,
            email,
            createdAt: new Date().toISOString(),
          };

          saveUserToStorage(user);
          set({ user, isAuthenticated: true, isLoading: false });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      // ── Sign Out ───────────────────────────────────────────────────────────
      signOut: () => {
        // Clear every trace of the user from localStorage
        clearUserFromStorage();
        set({ user: null, isAuthenticated: false, isLoading: false });
      },

      setLoading: (loading: boolean) => set({ isLoading: loading }),
    }),
    {
      name: 'statewise-auth',
      storage: createJSONStorage(() => localStorage),
      // Only persist the minimum needed to restore session on refresh
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

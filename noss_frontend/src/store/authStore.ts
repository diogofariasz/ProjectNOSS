import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type Role = 'MASTER' | 'NORMAL' | null

type AuthState = {
  id: number | null
  role: Role
  accessToken: string | null

  setId: (id: number | null) => void
  setRole: (role: Role) => void
  setAccessToken: (token: string | null) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      id: null,
      role: null,
      accessToken: null,

      setId: (id) =>
        set({
          id,
        }),

      setRole: (role) =>
        set({
          role,
        }),

      setAccessToken: (token) =>
        set({
          accessToken: token,
        }),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        id: state.id,
        role: state.role,
        accessToken: state.accessToken,
      }),
    },
  ),
)

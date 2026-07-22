import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  id: number
  email: string
  username: string
  gradeLevel: number
}

interface AuthStore {
  user: User | null
  token: string | null
  login: (token: string, user: User) => void
  logout: () => void
  setUser: (user: User) => void
}

export const useAuthStore = create<AuthStore>()(persist(
  (set) => ({
    user: null,
    token: null,
    login: (token: string, user: User) => set({ token, user }),
    logout: () => set({ token: null, user: null }),
    setUser: (user: User) => set({ user }),
  }),
  {
    name: 'xiaoboshi-auth',
  }
))

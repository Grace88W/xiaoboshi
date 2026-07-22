import axios from 'axios'
import { useAuthStore } from '../stores/authStore'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001/api/v1'

const api = axios.create({
  baseURL: API_BASE,
})

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const authService = {
  register: (email: string, username: string, password: string, gradeLevel: number) =>
    api.post('/auth/register', { email, username, password, gradeLevel }),
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
}

export const bookService = {
  getBooks: (gradeLevel?: number, category?: string) =>
    api.get('/books', { params: { gradeLevel, category } }),
  getBook: (id: number) => api.get(`/books/${id}`),
}

export const readingService = {
  startReading: (bookId: number) =>
    api.post(`/reading/${bookId}/start`, {}),
  completeReading: (bookId: number, data: any) =>
    api.post(`/reading/${bookId}/complete`, data),
  getProgress: () => api.get('/reading/progress'),
}

export const compositionService = {
  submit: (content: string, title?: string) =>
    api.post('/composition/submit', { content, title }),
}

export const studentService = {
  getDashboard: () => api.get('/student/dashboard'),
}

export default api

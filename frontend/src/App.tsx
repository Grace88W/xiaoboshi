import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import ReadingPage from './pages/ReadingPage'
import CompositionPage from './pages/CompositionPage'
import OralPage from './pages/OralPage'
import MistakesPage from './pages/MistakesPage'
import ReportPage from './pages/ReportPage'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/reading" element={<ProtectedRoute><ReadingPage /></ProtectedRoute>} />
        <Route path="/composition" element={<ProtectedRoute><CompositionPage /></ProtectedRoute>} />
        <Route path="/oral" element={<ProtectedRoute><OralPage /></ProtectedRoute>} />
        <Route path="/mistakes" element={<ProtectedRoute><MistakesPage /></ProtectedRoute>} />
        <Route path="/report" element={<ProtectedRoute><ReportPage /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

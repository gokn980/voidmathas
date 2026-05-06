import { Navigate, Route, Routes } from 'react-router-dom'
import GamePlayerPage from './routes/games/$gameId'
import HomePage from './routes/index'

export default function App() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(139,92,246,0.18),_transparent_35%),linear-gradient(180deg,_#08070d_0%,_#0f1020_100%)] text-white">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/games/:gameId" element={<GamePlayerPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

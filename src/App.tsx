import { Routes, Route } from 'react-router-dom'
import SimulationEntryPage from './pages/simulation/SimulationEntryPage'
import SimulationPage from './pages/simulation/SimulationPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<SimulationEntryPage />} />
      <Route path="/simulation/:caseId" element={<SimulationPage />} />
    </Routes>
  )
}

export default App

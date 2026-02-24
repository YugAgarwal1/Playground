import './App.css'
import Navbar from './Components/Navbar'
import HeroSection from './Components/HeroSection'
import HeroSeries from './Components/HeroSeries'
import LeagueSeason from './Components/LeagueSeason'
import AllLeagues from './Components/AllLeagues'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={
          <>
            <HeroSection />
            <HeroSeries />
          </>
        } />
        <Route path="/all-leagues" element={<AllLeagues />} />
        <Route path="/league/:leagueId/season/:seasonYear" element={<LeagueSeason />} />
      </Routes>
    </Router>
  )
}

export default App

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { HowItWorks, AIProblem, ScoreBreakdown, TrustStats, FinalCTA } from './components/Sections';
import './App.css';
import TechnicalPage from './components/TechnicalPage/TechnicalPage';

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <HowItWorks />
      <AIProblem />
      <ScoreBreakdown />
      <TrustStats />
      <FinalCTA />
      <TechnicalPage />
    </div>
  );
}

export default App;
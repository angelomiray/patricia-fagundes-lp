import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import PracticeAreas from './components/PracticeAreas'
import Location from './components/Location'
import Differentials from './components/Differentials'
import ContactCTA from './components/ContactCTA'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Hero />
        <About />
        <PracticeAreas />
        <Location />
        <Differentials />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  )
}

export default App

import Home from './components/Home'
import About from './components/About'
import Project from './components/Project'
import Skills from './components/Skills'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className="min-h-screen bg-[#030a1a] text-white selection:bg-cyan-500/30 selection:text-cyan-200">
      <Home />
      <About />
      <Project />
      <Skills />
      <Achievements />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
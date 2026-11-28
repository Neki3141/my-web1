import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import About from './sections/About/About'
import Skills from './sections/Skills/Skills'
import Projects from './sections/Projects/Projects'
import Journey from './sections/Journey/Journey'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <About />
        <Skills />
        <Projects />
        <Journey />
      </main>
      <Footer />
    </>
  )
}

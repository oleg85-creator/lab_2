import { useEffect, useState } from 'react'
import Reviews from './components/Reviews'
import ContactForm from './components/ContactForm'
import Header from './components/Header'
import About from './components/About'
import Experience from './components/Experience'
import Education from './components/Education'
import Skills from './components/Skills'
import Footer from './components/Footer'

function App() {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    const hour = new Date().getHours()
    setTheme(hour >= 7 && hour < 21 ? 'light' : 'dark')
  }, [])

  useEffect(() => {
    document.body.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))

  return (
    <div className="min-h-screen font-sans">
      <Header theme={theme} onToggle={toggleTheme} />
      <main className="mx-auto my-8 grid max-w-4xl gap-6 px-4 md:grid-cols-2">
        <About />
        <Experience />
        <Education />
        <Skills />
        <Reviews />
      </main>
      <Footer />
      <ContactForm />
    </div>
  )
}

export default App

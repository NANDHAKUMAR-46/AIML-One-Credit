import React from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { Navigation } from './components/Navigation'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Footer } from './components/Footer'
import './App.css'

function App(): React.ReactElement {
  return (
    <ThemeProvider>
      <div className="app">
        <Navigation />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}

export default App

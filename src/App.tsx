import React from 'react'
import { Header } from './components/Header'
import { ContactBar } from './components/ContactBar'
import { LeftColumn } from './components/LeftColumn'
import { RightColumn } from './components/RightColumn'
import { Footer } from './components/Footer'
import { portfolioData } from './data'
import './App.css'

function App(): React.ReactElement {
  return (
    <div className="app-container">
      <Header data={portfolioData} />
      <ContactBar contact={portfolioData.contact} />
      <main className="main-content">
        <LeftColumn data={portfolioData} />
        <RightColumn data={portfolioData} />
      </main>
      <Footer />
    </div>
  )
}

export default App

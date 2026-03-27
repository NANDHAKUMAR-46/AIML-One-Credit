import React, { useEffect, useState } from 'react'
import { portfolioData } from '../data'
import { useTheme } from '../context/ThemeContext'
import './Hero.css'

export const Hero: React.FC = () => {
  const { theme } = useTheme()
  const [isVisible, setIsVisible] = useState(false)
  const [currentText, setCurrentText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)

  const titles = [
    'AI/ML Engineer',
    'Full Stack Developer',
    'Problem Solver',
    'Tech Innovator'
  ]

  useEffect(() => {
    setIsVisible(true)

    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % titles.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const title = titles[currentIndex]
    let charIndex = 0
    const typeInterval = setInterval(() => {
      if (charIndex <= title.length) {
        setCurrentText(title.slice(0, charIndex))
        charIndex++
      } else {
        clearInterval(typeInterval)
      }
    }, 100)

    return () => clearInterval(typeInterval)
  }, [currentIndex])

  return (
    <section className={`hero ${isVisible ? 'visible' : ''}`}>
      <div className="hero-background">
        <div className="particle particle-1"></div>
        <div className="particle particle-2"></div>
        <div className="particle particle-3"></div>
        <div className="particle particle-4"></div>
        <div className="particle particle-5"></div>
      </div>

      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-greeting">
            Hi, I'm <span className="hero-name">{portfolioData.name.split(' ')[0]}</span>
          </h1>
          <h2 className="hero-title">
            <span className="typing-text">{currentText}</span>
            <span className="cursor">|</span>
          </h2>
          <p className="hero-subtitle">{portfolioData.subtitle}</p>
          <p className="hero-description">{portfolioData.summary}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View My Work
              <span className="btn-icon">🚀</span>
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get In Touch
              <span className="btn-icon">💬</span>
            </a>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-container">
            <img
              src={portfolioData.avatar || '/profile.svg'}
              alt={portfolioData.name}
              className="profile-avatar"
            />
            <div className="image-glow"></div>
          </div>
        </div>
      </div>

      <div className="hero-scroll">
        <div className="scroll-indicator">
          <span>Scroll Down</span>
          <div className="scroll-mouse">
            <div className="scroll-wheel"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
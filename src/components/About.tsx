import React, { useEffect, useState } from 'react'
import { portfolioData } from '../data'
import './About.css'

export const About: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.3 }
    )

    const element = document.getElementById('about')
    if (element) {
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-content">
          <div className={`about-text ${isVisible ? 'visible' : ''}`}>
            <h2 className="section-title">About Me</h2>
            <div className="about-description">
              <p>{portfolioData.about}</p>
            </div>

            <div className="about-highlights">
              <div className="highlight-item">
                <div className="highlight-icon">🎓</div>
                <div className="highlight-content">
                  <h3>Education</h3>
                  <p>{portfolioData.education[0]?.degree}</p>
                  <span>{portfolioData.education[0]?.institution}</span>
                </div>
              </div>

              <div className="highlight-item">
                <div className="highlight-icon">💼</div>
                <div className="highlight-content">
                  <h3>Experience</h3>
                  <p>AI/ML Research & Development</p>
                  <span>3+ Years</span>
                </div>
              </div>

              <div className="highlight-item">
                <div className="highlight-icon">🚀</div>
                <div className="highlight-content">
                  <h3>Projects</h3>
                  <p>{portfolioData.projects.length} Completed Projects</p>
                  <span>Full Stack & AI Solutions</span>
                </div>
              </div>
            </div>

            <div className="about-stats">
              <div className="stat">
                <div className="stat-number">
                  {portfolioData.skills.filter(s => s.level >= 80).length}
                </div>
                <div className="stat-label">Expert Skills</div>
              </div>
              <div className="stat">
                <div className="stat-number">
                  {portfolioData.certificates.length}
                </div>
                <div className="stat-label">Certifications</div>
              </div>
              <div className="stat">
                <div className="stat-number">
                  {portfolioData.experience.length}
                </div>
                <div className="stat-label">Experiences</div>
              </div>
              <div className="stat">
                <div className="stat-number">
                  {portfolioData.languages.length}
                </div>
                <div className="stat-label">Languages</div>
              </div>
            </div>
          </div>

          <div className={`about-visual ${isVisible ? 'visible' : ''}`}>
            <div className="visual-content">
              <div className="floating-elements">
                <div className="floating-element element-1">🤖</div>
                <div className="floating-element element-2">⚛️</div>
                <div className="floating-element element-3">🚀</div>
                <div className="floating-element element-4">📊</div>
                <div className="floating-element element-5">💻</div>
              </div>

              <div className="profile-card">
                <div className="card-header">
                  <img
                    src={portfolioData.avatar || '/profile.svg'}
                    alt={portfolioData.name}
                    className="card-avatar"
                  />
                  <div className="card-info">
                    <h3>{portfolioData.name}</h3>
                    <p>{portfolioData.title}</p>
                  </div>
                </div>

                <div className="card-skills">
                  <h4>Top Skills</h4>
                  <div className="skills-preview">
                    {portfolioData.skills.slice(0, 4).map(skill => (
                      <div key={skill.id} className="skill-preview">
                        <span className="skill-icon">{skill.icon}</span>
                        <span className="skill-name">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card-contact">
                  <a href={`mailto:${portfolioData.contact.email}`} className="contact-link">
                    <span className="contact-icon">✉️</span>
                    Get In Touch
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
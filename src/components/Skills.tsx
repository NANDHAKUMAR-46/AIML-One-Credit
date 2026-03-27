import React, { useState, useEffect } from 'react'
import { portfolioData } from '../data'
import './Skills.css'

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all')
  const [animatedBars, setAnimatedBars] = useState<Set<number>>(new Set())

  const categories = [
    { id: 'all', label: 'All Skills', icon: '🎯' },
    { id: 'technical', label: 'Technical', icon: '💻' },
    { id: 'soft', label: 'Soft Skills', icon: '🤝' },
    { id: 'tools', label: 'Tools', icon: '🛠️' },
    { id: 'languages', label: 'Languages', icon: '🌐' }
  ]

  const filteredSkills = activeCategory === 'all'
    ? portfolioData.skills
    : portfolioData.skills.filter(skill => skill.category === activeCategory)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const skillId = parseInt(entry.target.getAttribute('data-skill-id') || '0')
            setAnimatedBars(prev => new Set([...prev, skillId]))
          }
        })
      },
      { threshold: 0.5 }
    )

    const skillElements = document.querySelectorAll('.skill-item')
    skillElements.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [activeCategory])

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Skills & Expertise</h2>
          <p className="section-subtitle">
            A comprehensive overview of my technical and soft skills
          </p>
        </div>

        <div className="skills-categories">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
            >
              <span className="category-icon">{category.icon}</span>
              <span className="category-label">{category.label}</span>
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {filteredSkills.map(skill => (
            <div
              key={skill.id}
              className="skill-item"
              data-skill-id={skill.id}
            >
              <div className="skill-header">
                <div className="skill-info">
                  <span className="skill-icon">{skill.icon}</span>
                  <h3 className="skill-name">{skill.name}</h3>
                </div>
                <span className="skill-percentage">
                  {animatedBars.has(skill.id) ? skill.level : 0}%
                </span>
              </div>

              <div className="skill-progress">
                <div
                  className="skill-progress-bar"
                  style={{
                    width: animatedBars.has(skill.id) ? `${skill.level}%` : '0%'
                  }}
                >
                  <div className="skill-progress-fill"></div>
                </div>
              </div>

              <div className="skill-category">
                <span className={`category-tag category-${skill.category}`}>
                  {skill.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="skills-stats">
          <div className="stat-item">
            <div className="stat-number">
              {portfolioData.skills.filter(s => s.category === 'technical').length}
            </div>
            <div className="stat-label">Technical Skills</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">
              {portfolioData.skills.filter(s => s.level >= 80).length}
            </div>
            <div className="stat-label">Expert Level</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">
              {portfolioData.languages.length}
            </div>
            <div className="stat-label">Languages</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">
              {Math.round(portfolioData.skills.reduce((acc, skill) => acc + skill.level, 0) / portfolioData.skills.length)}
            </div>
            <div className="stat-label">Avg Proficiency</div>
          </div>
        </div>
      </div>
    </section>
  )
}
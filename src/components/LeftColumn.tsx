import React from 'react'
import type { PortfolioData } from '../types'
import './MainContent.css'

export const LeftColumn: React.FC<{ data: PortfolioData }> = ({ data }) => {
  return (
    <div className="left-column">
      {/* Skills Section */}
      <section className="skills-section">
        <h2>SKILLS</h2>
        <ul className="skills-list">
          {data.skills.map(skill => (
            <li key={skill.id}>{skill.name}</li>
          ))}
        </ul>
      </section>

      {/* Education Section */}
      <section className="education-section">
        <h2>EDUCATION</h2>
        <div className="education-item">
          <h3>{data.education.school}</h3>
          <p className="degree">{data.education.degree}</p>
        </div>
      </section>
    </div>
  )
}

import React, { useState } from 'react'
import { portfolioData } from '../data'
import './Projects.css'

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState('all')
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  const technologies = Array.from(
    new Set(portfolioData.projects.flatMap(project => project.technologies))
  )

  const filteredProjects = filter === 'all'
    ? portfolioData.projects
    : portfolioData.projects.filter(project =>
        project.technologies.includes(filter) ||
        (filter === 'featured' && project.featured)
      )

  const filterOptions = [
    { value: 'all', label: 'All Projects', icon: '📁' },
    { value: 'featured', label: 'Featured', icon: '⭐' },
    ...technologies.map(tech => ({ value: tech, label: tech, icon: '🔧' }))
  ]

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            A showcase of my recent work and technical expertise
          </p>
        </div>

        <div className="projects-filter">
          {filterOptions.map(option => (
            <button
              key={option.value}
              onClick={() => setFilter(option.value)}
              className={`filter-btn ${filter === option.value ? 'active' : ''}`}
            >
              <span className="filter-icon">{option.icon}</span>
              <span className="filter-label">{option.label}</span>
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map(project => (
            <div
              key={project.id}
              className={`project-card ${hoveredProject === project.id ? 'hovered' : ''}`}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className="project-image">
                <div className="project-placeholder">
                  <span className="project-icon">🚀</span>
                  <div className="project-tech-stack">
                    {project.technologies.slice(0, 3).map(tech => (
                      <span key={tech} className="tech-badge">{tech}</span>
                    ))}
                  </div>
                </div>
                {project.featured && (
                  <div className="project-badge">Featured</div>
                )}
              </div>

              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map(tech => (
                    <span key={tech} className="tech-tag">{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link github"
                    >
                      <span className="link-icon">📚</span>
                      Code
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link live"
                    >
                      <span className="link-icon">🌐</span>
                      Live Demo
                    </a>
                  )}
                </div>
              </div>

              <div className="project-overlay">
                <div className="overlay-content">
                  <h4>Technologies Used</h4>
                  <div className="overlay-tech">
                    {project.technologies.map(tech => (
                      <span key={tech} className="overlay-tech-item">{tech}</span>
                    ))}
                  </div>
                  <div className="overlay-actions">
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        View Code
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="projects-cta">
          <h3>Interested in working together?</h3>
          <p>Let's build something amazing together!</p>
          <a href="#contact" className="cta-btn">
            Get In Touch
            <span className="cta-icon">💬</span>
          </a>
        </div>
      </div>
    </section>
  )
}
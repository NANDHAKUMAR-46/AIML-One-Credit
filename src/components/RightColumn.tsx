import React from 'react'
import type { PortfolioData } from '../types'

interface RightColumnProps {
  data: PortfolioData
}

export const RightColumn: React.FC<RightColumnProps> = ({ data }) => {
  return (
    <div className="right-column">
      {/* Summary Section */}
      <section className="summary-section">
        <h2>SUMMARY</h2>
        <p>{data.summary}</p>
      </section>

      {/* Certificates Section */}
      <section className="certificates-section">
        <h2>CERTIFICATES</h2>
        <ul className="certificates-list">
          {data.certificates.map(cert => (
            <li key={cert.id}>{cert.title}</li>
          ))}
        </ul>
      </section>

      {/* Internship Section */}
      <section className="internship-section">
        <h2>INTERNSHIP</h2>
        <div className="internship-item">
          <h3>{data.internship.title}</h3>
          <p className="internship-title">
            <strong>{data.internship.courseTitle}</strong>
          </p>
          <p className="internship-duration">Duration: {data.internship.duration}</p>
          <p className="internship-organization">Supported by: {data.internship.organization}</p>
          <p className="internship-details">
            <strong>Certificate ID:</strong> {data.internship.certificateId}
            <br />
            <strong>Student ID:</strong> {data.internship.studentId}
          </p>
        </div>
      </section>

      {/* Experience Section */}
      <section className="experience-section">
        <h2>EXPERIENCE</h2>
        <ul className="experience-list">
          {data.experience.map(exp => (
            <li key={exp.id}>{exp.description}</li>
          ))}
        </ul>
      </section>

      {/* Languages Section */}
      <section className="languages-section">
        <h2>PREFERRED LANGUAGES</h2>
        <ul className="languages-list">
          {data.languages.map(lang => (
            <li key={lang.id}>
              {lang.proficiency}: <strong>{lang.language}</strong>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

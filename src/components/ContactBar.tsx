import React from 'react'
import type { ContactInfo } from '../types'
import './ContactBar.css'

interface ContactBarProps {
  contact: ContactInfo
}

export const ContactBar: React.FC<ContactBarProps> = ({ contact }) => {
  return (
    <section className="contact-info">
      <div className="contact-item">
        <span className="icon">📱</span>
        <span>{contact.phone}</span>
      </div>
      <div className="contact-item">
        <span className="icon">✉️</span>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
      </div>
      <div className="contact-item">
        <span className="icon">🔗</span>
        <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn Profile
        </a>
      </div>
    </section>
  )
}

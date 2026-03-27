import React from 'react'
import './Footer.css'

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; {currentYear} Nandhakumar K. All rights reserved.</p>
      </div>
    </footer>
  )
}

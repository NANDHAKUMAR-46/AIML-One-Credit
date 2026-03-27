import React from 'react'
import type { PortfolioData } from '../types'
import './Header.css'

interface HeaderProps {
  data: PortfolioData
}

export const Header: React.FC<HeaderProps> = ({ data }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="name-section">
          <h1 className="name">{data.name}</h1>
          <p className="title">{data.title}</p>
        </div>
        <div className="profile-section">
          <img src="/profile.svg" alt={data.name} className="profile-img" />
        </div>
      </div>
    </header>
  )
}

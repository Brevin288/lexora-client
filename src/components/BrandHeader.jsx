import React from 'react'
import { Link } from 'react-router-dom'

export default function BrandHeader() {
  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-mark">L</span>
        <div>
          <strong>Lexora</strong>
          <p>Legal System</p>
        </div>
      </div>
      <nav className="topnav">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  )
}

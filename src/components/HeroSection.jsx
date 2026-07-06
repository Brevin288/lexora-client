import React from 'react'

export default function HeroSection() {
  return (
    <section className="hero-card">
      <p className="eyebrow">Trusted legal workflow management</p>
      <h1>Clarity, control, and confidence for every case.</h1>
      <p className="hero-text">
        Streamline client matters, monitor deadlines, and present your legal practice with a polished digital experience.
      </p>
      <div className="hero-actions">
        <a href="#contact" className="btn btn-primary">Book a consultation</a>
        <a href="#services" className="btn btn-secondary">Explore services</a>
      </div>
      <div className="pill-list">
        <span>Case management</span>
        <span>Client tracking</span>
        <span>Smart scheduling</span>
      </div>
    </section>
  )
}

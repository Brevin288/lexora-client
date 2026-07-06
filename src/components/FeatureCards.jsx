import React from 'react'

export default function FeatureCards() {
  return (
    <section className="info-grid" id="services">
      <article>
        <div className="card-icon">⚖️</div>
        <h2>Built for focus</h2>
        <p>Present your legal work with clarity, confidence, and a professional experience.</p>
      </article>
      <article id="about">
        <div className="card-icon">📅</div>
        <h2>Made for progress</h2>
        <p>Stay on top of milestones, court dates, and client communication without the clutter.</p>
      </article>
    </section>
  )
}

import React from 'react'
import BrandHeader from '../components/BrandHeader'
import HeroSection from '../components/HeroSection'
import FeatureCards from '../components/FeatureCards'
import Highlights from '../components/Highlights'

export default function HomePage() {
  return (
    <div className="app-shell">
      <BrandHeader />
      <HeroSection />
      <FeatureCards />
      <Highlights />

      <section className="contact-banner" id="contact">
        <h3>Ready to modernize your legal workflow?</h3>
        <p>Bring order to your cases and give your clients a better experience from the first meeting onward.</p>
        <div className="contact-cta-row">
          <a className="contact-cta primary" href="https://wa.me/254745784033" target="_blank" rel="noreferrer">
            📱 WhatsApp: 0745784033
          </a>
          <a className="contact-cta secondary" href="https://www.instagram.com/mind_of_brev" target="_blank" rel="noreferrer">
            📸 Instagram: @mind_of_brev
          </a>
          <a className="contact-cta tertiary" href="mailto:owuorbrevin1@gmail.com">
            ✉️ Email: owuorbrevin1@gmail.com
          </a>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 Lexora Legal System</p>
      </footer>
    </div>
  )
}

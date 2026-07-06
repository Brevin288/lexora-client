import React from 'react'
import { Link } from 'react-router-dom'

export default function ContactPage() {
  return (
    <div className="page-shell">
      <h1>Contact Us</h1>
      <p>Reach out to schedule a consultation or learn more about the platform.</p>
      <Link to="/" className="btn btn-primary">Back home</Link>
    </div>
  )
}

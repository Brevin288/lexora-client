import React from 'react'
import { Link } from 'react-router-dom'

export default function AboutPage() {
  return (
    <div className="page-shell">
      <h1>About Lexora</h1>
      <p>
        Lexora helps legal teams coordinate cases, manage deadlines, and keep communication clear.
      </p>
      <Link to="/" className="btn btn-primary">Back home</Link>
    </div>
  )
}

import React from 'react'

export default function Landing({ goTo }) {
  return (
    <div className="landing">
      <div className="landing-hero">
        <div className="landing-card">
          <h1>GreenNest — Houseplants for every home</h1>
          <p>
            At GreenNest, we bring carefully selected houseplants to brighten your living spaces.
            Whether you're a first-time plant parent or a seasoned green thumb, our curated selection
            will help you find the perfect plant companion.
          </p>
          <div className="cta-row">
            <button className="btn primary" onClick={() => goTo('products')}>
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

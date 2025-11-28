import React from 'react'
import { useSelector } from 'react-redux'
import { selectTotalItems } from '../store/cartSlice'

export default function Header({ goTo }) {
  const totalItems = useSelector(selectTotalItems)

  return (
    <header className="header">
      <div className="header-left">
        <button className="brand" onClick={() => goTo('products')}>
          GreenNest
        </button>
        <nav className="nav">
          <button onClick={() => goTo('products')}>Products</button>
          <button onClick={() => goTo('cart')}>Cart</button>
        </nav>
      </div>

      <div className="header-right">
        <button className="cart-btn" onClick={() => goTo('cart')} aria-label="Cart">
          <svg className="cart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 7h14l-2-7M9 21a1 1 0 100-2 1 1 0 000 2zm6 0a1 1 0 100-2 1 1 0 000 2z" />
          </svg>
          <span className="cart-count" data-testid="cart-count">{totalItems}</span>
        </button>
      </div>
    </header>
  )
}

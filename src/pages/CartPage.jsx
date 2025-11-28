import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Header from '../components/Header'
import CartItem from '../components/CartItem'
import {
  selectCartEntries,
  selectTotalItems,
  selectTotalCost,
  increase,
  decrease,
  removeItem
} from '../store/cartSlice'

export default function CartPage({ goTo }) {
  const dispatch = useDispatch()
  const cartEntries = useSelector(selectCartEntries)
  const totalItems = useSelector(selectTotalItems)
  const totalCost = useSelector(selectTotalCost)

  return (
    <div className="page">
      <Header goTo={goTo} />
      <main className="container">
        <h2>Shopping Cart</h2>

        <div className="summary">
          <div>Total plants: <strong>{totalItems}</strong></div>
          <div>Total cost: <strong>₹{totalCost.toFixed(2)}</strong></div>
        </div>

        <div className="cart-list">
          {cartEntries.length === 0 && <div className="empty">Your cart is empty.</div>}

          {cartEntries.map((entry) => (
            <CartItem
              key={entry.plant.id}
              entry={entry}
              onIncrease={(id) => dispatch(increase(id))}
              onDecrease={(id) => dispatch(decrease(id))}
              onDelete={(id) => dispatch(removeItem(id))}
            />
          ))}
        </div>

        <div className="cart-actions">
          <button className="btn primary" onClick={() => alert('Coming Soon')}>Checkout</button>
          <button className="btn" onClick={() => goTo('products')}>Continue Shopping</button>
        </div>
      </main>
    </div>
  )
}

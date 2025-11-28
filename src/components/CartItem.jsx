import React from 'react'

export default function CartItem({ entry, onIncrease, onDecrease, onDelete }) {
  const { plant, qty } = entry
  return (
    <div className="cart-item">
      <img className="cart-thumb" src={plant.thumbnail} alt={plant.name} />
      <div className="cart-info">
        <div className="cart-name">{plant.name}</div>
        <div className="cart-unit">Unit price: ₹{plant.price.toFixed(2)}</div>
      </div>

      <div className="cart-controls">
        <button className="small-btn" onClick={() => onDecrease(plant.id)}>-</button>
        <div className="qty">{qty}</div>
        <button className="small-btn" onClick={() => onIncrease(plant.id)}>+</button>
        <button className="small-btn" onClick={() => onDelete(plant.id)}>Delete</button>
      </div>
    </div>
  )
}

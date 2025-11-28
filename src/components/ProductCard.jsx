import React from 'react'

export default function ProductCard({ plant, onAdd, disabled }) {
  return (
    <div className="card">
      <img src={plant.thumbnail} alt={plant.name} className="thumb" />
      <div className="card-body">
        <div className="card-title">{plant.name}</div>
        <div className="card-price">₹{plant.price.toFixed(2)}</div>
        <button
          className={`btn ${disabled ? 'disabled' : 'primary'}`}
          onClick={() => onAdd(plant)}
          disabled={disabled}
        >
          {disabled ? 'Added' : 'Add to Cart'}
        </button>
      </div>
    </div>
  )
}

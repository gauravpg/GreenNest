import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Header from '../components/Header'
import ProductCard from '../components/ProductCard'
import { addItem, selectHasItem } from '../store/cartSlice'

export default function ProductsPage({ categories, goTo }) {
  const dispatch = useDispatch()

  // selector factory to check if a given id exists
  const useHasItem = (id) => useSelector(selectHasItem(id))

  const handleAdd = (plant) => {
    dispatch(addItem(plant))
  }

  return (
    <div className="page">
      <Header goTo={goTo} />
      <main className="container">
        <h2>Our Plants</h2>

        {Object.keys(categories).map((cat) => (
          <section key={cat} className="category-section">
            <h3>{cat}</h3>
            <div className="grid">
              {categories[cat].map((p) => (
                <ProductCard
                  key={p.id}
                  plant={p}
                  onAdd={handleAdd}
                  disabled={useHasItem(p.id)}
                />
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  )
}

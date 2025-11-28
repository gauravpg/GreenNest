import React, { useState } from 'react'
import plantsData from './data/plants'
import Landing from './pages/Landing'
import ProductsPage from './pages/ProductsPage'
import CartPage from './pages/CartPage'

export default function App() {
  // pages: 'landing' | 'products' | 'cart'
  const [page, setPage] = useState('landing')

  const goTo = (p) => setPage(p)

  // group plants into categories
  const categories = plantsData.reduce((map, p) => {
    if (!map[p.category]) map[p.category] = []
    map[p.category].push(p)
    return map
  }, {})

  return (
    <>
      {page === 'landing' && <Landing goTo={goTo} />}

      {page === 'products' && (
        <ProductsPage
          categories={categories}
          goTo={goTo}
        />
      )}

      {page === 'cart' && (
        <CartPage
          goTo={goTo}
        />
      )}
    </>
  )
}

import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: {}
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action) {
      const plant = action.payload
      if (!state.items[plant.id]) {
        state.items[plant.id] = { plant, qty: 1 }
      }
    },
    increase(state, action) {
      const id = action.payload
      if (state.items[id]) {
        state.items[id].qty += 1
      }
    },
    decrease(state, action) {
      const id = action.payload
      if (state.items[id]) {
        state.items[id].qty -= 1
        if (state.items[id].qty <= 0) {
          delete state.items[id]
        }
      }
    },
    removeItem(state, action) {
      const id = action.payload
      if (state.items[id]) {
        delete state.items[id]
      }
    },
    clearCart(state) {
      state.items = {}
    }
  }
})

export const { addItem, increase, decrease, removeItem, clearCart } = cartSlice.actions

export const selectCartItems = (state) => state.cart.items
export const selectCartEntries = (state) => Object.values(state.cart.items)
export const selectTotalItems = (state) =>
  Object.values(state.cart.items).reduce((s, e) => s + e.qty, 0)
export const selectTotalCost = (state) =>
  Object.values(state.cart.items).reduce((s, e) => s + e.qty * e.plant.price, 0)
export const selectHasItem = (id) => (state) => !!state.cart.items[id]

export default cartSlice.reducer

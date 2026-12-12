import { useCallback, useMemo, useState } from 'react'
import { CartContext } from './CartContext'
const CART_KEY = 'forma_cart'

function readCart() {
  try {
    const parsed = JSON.parse(window.sessionStorage.getItem(CART_KEY) || '[]')
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readCart)

  const updateItems = useCallback((updater) => {
    setItems((current) => {
      const next = updater(current)
      window.sessionStorage.setItem(CART_KEY, JSON.stringify(next))
      return next
    })
  }, [])

  const addItem = useCallback((product) => {
    updateItems((current) => {
      const existing = current.find((item) => item._id === product._id)
      return existing
        ? current.map((item) => item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { ...product, quantity: 1 }]
    })
  }, [updateItems])

  const setQuantity = useCallback((id, quantity) => {
    updateItems((current) => current
      .map((item) => item._id === id ? { ...item, quantity: Math.max(1, quantity) } : item))
  }, [updateItems])

  const removeItem = useCallback((id) => {
    updateItems((current) => current.filter((item) => item._id !== id))
  }, [updateItems])

  const clearCart = useCallback(() => {
    updateItems(() => [])
  }, [updateItems])

  const value = useMemo(() => ({
    items,
    itemCount: items.reduce((total, item) => total + item.quantity, 0),
    subtotal: items.reduce((total, item) => total + Number(item.price) * item.quantity, 0),
    addItem,
    setQuantity,
    removeItem,
    clearCart,
  }), [items, addItem, setQuantity, removeItem, clearCart])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

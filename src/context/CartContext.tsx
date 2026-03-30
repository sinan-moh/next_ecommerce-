'use client'


import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  ReactNode,
} from 'react'

export interface CartItem {
  id: number
  title: string
  price: number
  image: string
  category: string
  quantity: number
}

interface CartContextType {
  cart: CartItem[]
  addToCart: (item: Omit<CartItem, 'quantity'>) => void
  removeFromCart: (id: number) => void
  updateQty: (id: number, qty: number) => void
  clearCart: () => void
  cartCount: number
  cartTotal: number
}

// ── Reducer — pure, no side effects ──────────────────
type Action =
  | { type: 'ADD';    item: Omit<CartItem, 'quantity'> }
  | { type: 'REMOVE'; id: number }
  | { type: 'UPDATE'; id: number; qty: number }
  | { type: 'CLEAR' }
  | { type: 'LOAD';   cart: CartItem[] }

function cartReducer(state: CartItem[], action: Action): CartItem[] {
  switch (action.type) {
    case 'LOAD':
      return action.cart
    case 'ADD': {
      const exists = state.find((i) => i.id === action.item.id)
      if (exists) {
        return state.map((i) =>
          i.id === action.item.id ? { ...i, quantity: i.quantity + 1 } : i
        )
      }
      return [...state, { ...action.item, quantity: 1 }]
    }
    case 'REMOVE':
      return state.filter((i) => i.id !== action.id)
    case 'UPDATE':
      if (action.qty < 1) return state
      return state.map((i) =>
        i.id === action.id ? { ...i, quantity: action.qty } : i
      )
    case 'CLEAR':
      return []
    default:
      return state
  }
}

const KEY = 'luxenova_cart'
const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  // ✅ Always start with [] — identical on server and client (no mismatch)
  const [cart, dispatch] = useReducer(cartReducer, [])

  // ✅ Load from localStorage after mount
  // Using layout effect would be ideal but useEffect is fine here —
  // we dispatch to the reducer (external system sync = correct useEffect use)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY)
      if (!raw) return
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length > 0) {
        dispatch({ type: 'LOAD', cart: parsed })
      }
    } catch {}
  }, []) // ✅ empty deps — runs once after mount, no cascading

  // ✅ Persist — syncing TO external system = correct useEffect use
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(cart))
    } catch {}
  }, [cart])

  const addToCart    = useCallback((item: Omit<CartItem, 'quantity'>) => dispatch({ type: 'ADD',    item }),          [])
  const removeFromCart = useCallback((id: number) =>                       dispatch({ type: 'REMOVE', id }),            [])
  const updateQty    = useCallback((id: number, qty: number) =>            dispatch({ type: 'UPDATE', id, qty }),       [])
  const clearCart    = useCallback(() =>                                    dispatch({ type: 'CLEAR' }),                 [])

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0)
  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0)

  return (
    <CartContext.Provider value={{
      cart, addToCart, removeFromCart,
      updateQty, clearCart, cartCount, cartTotal,
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}
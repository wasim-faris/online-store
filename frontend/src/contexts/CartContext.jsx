import { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext(null);

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find(
        (i) => i.id === action.item.id && i.size === action.item.size
      );
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === action.item.id && i.size === action.item.size
              ? { ...i, qty: i.qty + action.item.qty }
              : i
          ),
        };
      }
      return { ...state, items: [...state.items, action.item] };
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(
          (i) => !(i.id === action.id && i.size === action.size)
        ),
      };
    case 'UPDATE_QTY':
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.id && i.size === action.size
            ? { ...i, qty: action.qty }
            : i
        ),
      };
    case 'CLEAR':
      return { ...state, items: [] };
    case 'SET_OPEN':
      return { ...state, isOpen: action.open };
    default:
      return state;
  }
};

const initial = () => {
  try {
    const saved = localStorage.getItem('clouzie_cart');
    if (saved) return { items: JSON.parse(saved), isOpen: false };
  } catch (_) {}
  return { items: [], isOpen: false };
};

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, initial);

  useEffect(() => {
    localStorage.setItem('clouzie_cart', JSON.stringify(state.items));
  }, [state.items]);

  const totalItems = state.items.reduce((acc, i) => acc + i.qty, 0);
  const totalPrice = state.items.reduce((acc, i) => acc + i.price * i.qty, 0);

  return (
    <CartContext.Provider value={{ state, dispatch, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};

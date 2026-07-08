import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { useToast } from '../../contexts/ToastContext';
import { formatPrice } from '../../utils';
import Drawer from '../common/Drawer';
import Button from '../common/Button';
import QuantitySelector from '../ui/QuantitySelector';

export default function CartSidebar() {
  const { state, dispatch, totalPrice } = useCart();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const close = () => dispatch({ type: 'SET_OPEN', open: false });

  const handleCheckout = () => {
    close();
    navigate('/checkout');
  };

  return (
    <Drawer isOpen={state.isOpen} onClose={close} title="Your Cart" side="right" width="max-w-md">
      {state.items.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full py-24 gap-5 text-center px-6">
          <div className="w-16 h-16 rounded-full bg-brown-50 flex items-center justify-center">
            <ShoppingBag size={28} className="text-brown-light" />
          </div>
          <div>
            <p className="font-serif text-xl text-text-primary">Your cart is empty</p>
            <p className="text-sm text-text-secondary font-sans mt-2">Add some beautiful pieces to get started.</p>
          </div>
          <Button onClick={() => { close(); navigate('/collection'); }}>
            Browse Collection
          </Button>
        </div>
      ) : (
        <div className="flex flex-col h-full">
          {/* Items */}
          <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-4">
            <AnimatePresence initial={false}>
              {state.items.map((item) => (
                <motion.div
                  key={`${item.id}-${item.size}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20, height: 0, marginBottom: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex gap-4 border-b border-border pb-4 last:border-0"
                >
                  <Link to={`/product/${item.id}`} onClick={close} className="flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-20 h-26 object-cover rounded-lg" style={{ aspectRatio: '3/4' }} />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link to={`/product/${item.id}`} onClick={close}>
                      <h4 className="font-serif text-sm text-text-primary leading-snug hover:text-brown transition-colors line-clamp-2">{item.name}</h4>
                    </Link>
                    <p className="text-xs text-text-secondary font-sans mt-0.5">Size: {item.size}</p>
                    <div className="flex items-center justify-between mt-3">
                      <QuantitySelector
                        value={item.qty}
                        onChange={(qty) => dispatch({ type: 'UPDATE_QTY', id: item.id, size: item.size, qty })}
                        min={1}
                        max={10}
                      />
                      <div className="flex items-center gap-3">
                        <span className="font-sans text-sm font-medium text-text-primary">{formatPrice(item.price * item.qty)}</span>
                        <button
                          onClick={() => {
                            dispatch({ type: 'REMOVE_ITEM', id: item.id, size: item.size });
                            addToast('Item removed from cart', 'info');
                          }}
                          className="text-text-secondary hover:text-error transition-colors"
                          aria-label="Remove"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <div className="border-t border-border px-6 py-6 flex flex-col gap-4 bg-bg-secondary">
            <div className="flex justify-between text-sm font-sans">
              <span className="text-text-secondary">Subtotal</span>
              <span className="font-medium text-text-primary">{formatPrice(totalPrice)}</span>
            </div>
            <div className="flex justify-between text-sm font-sans">
              <span className="text-text-secondary">Shipping</span>
              <span className="text-success font-medium">{totalPrice >= 120 ? 'Free' : formatPrice(9.99)}</span>
            </div>
            <div className="flex justify-between font-medium font-sans text-base pt-3 border-t border-border">
              <span>Total</span>
              <span>{formatPrice(totalPrice >= 120 ? totalPrice : totalPrice + 9.99)}</span>
            </div>
            <Button fullWidth onClick={handleCheckout}>
              Proceed to Checkout
            </Button>
            <button onClick={close} className="text-center text-sm font-sans text-text-secondary hover:text-brown transition-colors underline underline-offset-2">
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </Drawer>
  );
}

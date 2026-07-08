import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { useToast } from '../../contexts/ToastContext';
import { formatPrice } from '../../utils';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import QuantitySelector from '../../components/ui/QuantitySelector';
import SectionTitle from '../../components/ui/SectionTitle';

export default function CartFeature() {
  const { state, dispatch, totalPrice, totalItems } = useCart();
  const { addToast } = useToast();
  const navigate = useNavigate();

  if (state.items.length === 0) {
    return (
      <div className="container-custom py-24 flex flex-col items-center justify-center text-center">
        <div className="w-20 h-20 bg-brown-50 rounded-full flex items-center justify-center mb-6">
          <ShoppingBag size={32} className="text-brown" />
        </div>
        <SectionTitle title="Your Cart is Empty" subtitle="Looks like you haven't added any items to your cart yet." center />
        <Button onClick={() => navigate('/collection')} className="mt-4">
          Continue Shopping
        </Button>
      </div>
    );
  }

  const shipping = totalPrice >= 120 ? 0 : 9.99;
  const finalTotal = totalPrice + shipping;

  return (
    <div className="container-custom py-16">
      <SectionTitle eyebrow="Shopping Cart" title={`Your Cart (${totalItems})`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
        {/* Items List */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-border text-xs font-medium font-sans tracking-[0.1em] uppercase text-text-secondary">
            <div className="col-span-6">Product</div>
            <div className="col-span-2 text-center">Quantity</div>
            <div className="col-span-2 text-right">Price</div>
            <div className="col-span-2 text-right">Total</div>
          </div>

          <AnimatePresence>
            {state.items.map((item) => (
              <motion.div
                key={`${item.id}-${item.size}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0, margin: 0, padding: 0 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:items-center py-6 border-b border-border last:border-0"
              >
                {/* Product */}
                <div className="col-span-1 md:col-span-6 flex gap-4">
                  <Link to={`/product/${item.id}`} className="flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-24 h-32 object-cover rounded-sm" />
                  </Link>
                  <div className="flex flex-col justify-center">
                    <Link to={`/product/${item.id}`}>
                      <h3 className="font-serif text-lg text-text-primary hover:text-brown transition-colors mb-1">{item.name}</h3>
                    </Link>
                    <p className="text-sm font-sans text-text-secondary mb-3">Size: {item.size}</p>
                    <button
                      onClick={() => {
                        dispatch({ type: 'REMOVE_ITEM', id: item.id, size: item.size });
                        addToast('Item removed from cart', 'info');
                      }}
                      className="text-xs font-sans text-text-secondary flex items-center gap-1.5 hover:text-error transition-colors w-fit"
                    >
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                </div>

                {/* Mobile Price */}
                <div className="md:hidden flex justify-between items-center mt-2">
                  <span className="text-sm text-text-secondary font-sans">Price:</span>
                  <span className="font-medium font-sans">{formatPrice(item.price)}</span>
                </div>

                {/* Qty */}
                <div className="col-span-1 md:col-span-2 flex items-center justify-between md:justify-center mt-2 md:mt-0">
                  <span className="md:hidden text-sm text-text-secondary font-sans">Qty:</span>
                  <QuantitySelector
                    value={item.qty}
                    onChange={(qty) => dispatch({ type: 'UPDATE_QTY', id: item.id, size: item.size, qty })}
                  />
                </div>

                {/* Desktop Price */}
                <div className="hidden md:block col-span-2 text-right font-sans text-text-primary">
                  {formatPrice(item.price)}
                </div>

                {/* Total */}
                <div className="flex justify-between items-center mt-2 md:mt-0 md:col-span-2 md:justify-end font-sans font-medium text-text-primary">
                  <span className="md:hidden text-sm text-text-secondary font-sans font-normal">Subtotal:</span>
                  {formatPrice(item.price * item.qty)}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <div className="lg:col-span-4">
          <div className="bg-bg-secondary p-8 rounded-sm">
            <h3 className="font-serif text-xl text-text-primary mb-6">Order Summary</h3>
            
            <div className="flex flex-col gap-4 mb-6 pb-6 border-b border-border">
              <div className="flex justify-between text-sm font-sans text-text-secondary">
                <span>Subtotal</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-sm font-sans text-text-secondary">
                <span>Shipping</span>
                <span>{shipping === 0 ? <span className="text-success">Free</span> : formatPrice(shipping)}</span>
              </div>
            </div>

            <div className="flex justify-between items-center mb-8">
              <span className="font-serif text-lg text-text-primary">Total</span>
              <span className="font-sans text-xl font-medium text-text-primary">{formatPrice(finalTotal)}</span>
            </div>

            <Button fullWidth onClick={() => navigate('/checkout')} size="lg" className="mb-4">
              Proceed to Checkout
            </Button>
            
            <div className="text-center mt-6">
              <p className="text-xs font-sans text-text-secondary flex items-center justify-center gap-1.5">
                <Shield size={14} /> Secure Checkout
              </p>
            </div>
          </div>

          {/* Coupon UI */}
          <div className="mt-6 p-6 border border-border rounded-sm">
            <h4 className="text-sm font-sans font-medium text-text-primary mb-3">Have a promo code?</h4>
            <div className="flex gap-2">
              <Input placeholder="Enter code" className="py-2" />
              <Button variant="secondary" className="px-4">Apply</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Shield({ size }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    </svg>
  );
}

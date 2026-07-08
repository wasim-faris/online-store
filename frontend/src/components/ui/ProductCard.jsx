import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { useToast } from '../../contexts/ToastContext';
import { formatPrice } from '../../utils';
import Badge from '../common/Badge';

export default function ProductCard({ product }) {
  const { dispatch } = useCart();
  const { addToast } = useToast();
  const [wished, setWished] = useState(false);
  const [adding, setAdding] = useState(false);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setAdding(true);
    setTimeout(() => {
      dispatch({
        type: 'ADD_ITEM',
        item: {
          id: product.id,
          name: product.name,
          price: product.price,
          size: product.sizes[0],
          image: product.images[0],
          qty: 1,
        },
      });
      dispatch({ type: 'SET_OPEN', open: true });
      addToast(`${product.name} added to cart`, 'success');
      setAdding(false);
    }, 400);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className="group"
    >
      <Link to={`/product/${product.id}`} className="block">
        {/* Image */}
        <div className="relative overflow-hidden rounded-card bg-bg-secondary aspect-[3/4]">
          <motion.img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.06 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            loading="lazy"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNew && <Badge variant="new">New</Badge>}
            {discount && <Badge variant="sale">-{discount}%</Badge>}
          </div>

          {/* Wishlist */}
          <button
            onClick={(e) => { e.preventDefault(); setWished(!wished); }}
            className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center bg-white rounded-full shadow-card opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:scale-110"
            aria-label="Add to wishlist"
          >
            <Heart size={16} className={wished ? 'fill-error text-error' : 'text-text-secondary'} />
          </button>

          {/* Quick add overlay */}
          <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <motion.button
              onClick={handleAddToCart}
              whileTap={{ scale: 0.97 }}
              className="w-full py-3 bg-brown text-white text-xs font-medium font-sans tracking-wide flex items-center justify-center gap-2 hover:bg-brown-dark transition-colors"
            >
              {adding ? (
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <ShoppingBag size={14} />
                  Quick Add
                </>
              )}
            </motion.button>
          </div>
        </div>

        {/* Info */}
        <div className="pt-4">
          <p className="text-xs font-sans text-text-secondary mb-1 tracking-wide">{product.category}</p>
          <h3 className="font-serif text-base text-text-primary mb-2 leading-snug group-hover:text-brown transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center gap-2">
            <span className="font-sans font-medium text-text-primary">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="font-sans text-sm text-text-secondary line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          {/* Rating */}
          <div className="flex items-center gap-1 mt-1.5">
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map((s) => (
                <span key={s} className={`text-[10px] ${s <= Math.round(product.rating) ? 'text-brown' : 'text-border'}`}>★</span>
              ))}
            </div>
            <span className="text-xs text-text-secondary font-sans">({product.reviewCount})</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

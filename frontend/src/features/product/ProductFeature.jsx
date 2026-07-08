import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Ruler, Truck, RotateCcw, Share2 } from 'lucide-react';
import { formatPrice } from '../../utils';
import { useCart } from '../../contexts/CartContext';
import { useToast } from '../../contexts/ToastContext';
import ProductGallery from '../../components/ui/ProductGallery';
import QuantitySelector from '../../components/ui/QuantitySelector';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';

export default function ProductFeature({ product }) {
  const { dispatch } = useCart();
  const { addToast } = useToast();
  const [size, setSize] = useState(product.sizes[0]);
  const [qty, setQty] = useState(1);
  const [wished, setWished] = useState(false);
  const [adding, setAdding] = useState(false);

  const handleAddToCart = () => {
    setAdding(true);
    setTimeout(() => {
      dispatch({
        type: 'ADD_ITEM',
        item: {
          id: product.id,
          name: product.name,
          price: product.price,
          size,
          image: product.images[0],
          qty,
        },
      });
      dispatch({ type: 'SET_OPEN', open: true });
      addToast(`${qty}x ${product.name} added to cart`, 'success');
      setAdding(false);
    }, 500);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
      {/* Left: Gallery */}
      <div>
        <ProductGallery images={product.images} name={product.name} />
      </div>

      {/* Right: Info */}
      <div className="flex flex-col">
        {/* Badges */}
        <div className="flex gap-2 mb-4">
          {product.isNew && <Badge variant="new">New Arrival</Badge>}
          {discount && <Badge variant="sale">Save {discount}%</Badge>}
        </div>

        {/* Title & Price */}
        <h1 className="font-serif text-3xl lg:text-4xl text-text-primary mb-3 leading-tight">
          {product.name}
        </h1>
        <div className="flex items-center gap-3 mb-6">
          <span className="font-sans text-2xl font-medium text-text-primary">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="font-sans text-lg text-text-secondary line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-8 pb-8 border-b border-border">
          <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <span key={s} className={`text-sm ${s <= Math.round(product.rating) ? 'text-brown' : 'text-border'}`}>★</span>
            ))}
          </div>
          <span className="text-sm font-sans text-text-secondary">
            {product.rating} ({product.reviewCount} reviews)
          </span>
        </div>

        {/* Description */}
        <p className="font-sans text-text-secondary leading-relaxed mb-8">
          {product.description}
        </p>

        {/* Color */}
        <div className="mb-6">
          <span className="text-xs font-medium font-sans tracking-[0.15em] uppercase text-text-primary block mb-3">
            Color
          </span>
          <p className="text-sm font-sans text-text-secondary">{product.colors.join(', ')}</p>
        </div>

        {/* Size */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium font-sans tracking-[0.15em] uppercase text-text-primary">
              Size
            </span>
            <button className="flex items-center gap-1.5 text-xs font-sans text-brown hover:text-brown-dark transition-colors">
              <Ruler size={14} /> Size Guide
            </button>
          </div>
          <div className="flex flex-wrap gap-3">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`w-12 h-12 flex items-center justify-center border font-sans text-sm rounded-sm transition-all ${
                  size === s
                    ? 'bg-brown text-white border-brown'
                    : 'bg-white text-text-primary border-border hover:border-brown hover:text-brown'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-4 mb-10 pb-10 border-b border-border">
          <div className="flex items-center gap-4">
            <QuantitySelector value={qty} onChange={setQty} />
            <Button onClick={handleAddToCart} loading={adding} className="flex-1 py-4 text-base">
              Add to Cart
            </Button>
            <button
              onClick={() => setWished(!wished)}
              className={`w-14 h-14 flex items-center justify-center border rounded-sm transition-colors ${
                wished ? 'border-error bg-error/5 text-error' : 'border-border bg-white text-text-secondary hover:border-brown hover:text-brown'
              }`}
              aria-label="Add to wishlist"
            >
              <Heart size={20} className={wished ? 'fill-error text-error' : ''} />
            </button>
          </div>
        </div>

        {/* Features list */}
        <ul className="flex flex-col gap-4 text-sm font-sans text-text-secondary">
          <li className="flex items-start gap-3">
            <Truck size={18} className="text-brown flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-text-primary mb-1">Free Shipping</p>
              <p>On all orders over $120. Standard delivery 3-5 business days.</p>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <RotateCcw size={18} className="text-brown flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-text-primary mb-1">Free Returns</p>
              <p>Return within 30 days for a full refund or exchange.</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}

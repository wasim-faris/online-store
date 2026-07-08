import { Minus, Plus } from 'lucide-react';
import { clamp } from '../../utils';

export default function QuantitySelector({ value, onChange, min = 1, max = 10 }) {
  return (
    <div className="inline-flex items-center border border-border rounded-sm">
      <button
        onClick={() => onChange(clamp(value - 1, min, max))}
        disabled={value <= min}
        className="w-10 h-10 flex items-center justify-center text-text-secondary hover:text-brown hover:bg-brown-50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        aria-label="Decrease quantity"
      >
        <Minus size={14} />
      </button>
      <span className="w-10 text-center text-sm font-sans font-medium text-text-primary select-none">
        {value}
      </span>
      <button
        onClick={() => onChange(clamp(value + 1, min, max))}
        disabled={value >= max}
        className="w-10 h-10 flex items-center justify-center text-text-secondary hover:text-brown hover:bg-brown-50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        aria-label="Increase quantity"
      >
        <Plus size={14} />
      </button>
    </div>
  );
}

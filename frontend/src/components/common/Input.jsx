import { forwardRef } from 'react';
import { cn } from '../../utils';

const Input = forwardRef(({ label, error, className = '', ...props }, ref) => (
  <div className="flex flex-col gap-1.5">
    {label && (
      <label className="text-xs font-medium font-sans tracking-wide text-text-secondary uppercase">
        {label}
      </label>
    )}
    <input
      ref={ref}
      className={cn(
        'w-full px-4 py-3 border border-border rounded-sm text-sm font-sans',
        'focus:border-brown focus:ring-1 focus:ring-brown/20 transition-all duration-200',
        'placeholder:text-text-secondary/60 bg-white text-text-primary',
        error && 'border-error focus:border-error focus:ring-error/20',
        className
      )}
      {...props}
    />
    {error && <span className="text-xs text-error font-sans">{error}</span>}
  </div>
));

Input.displayName = 'Input';
export default Input;

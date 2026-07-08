import { cn } from '../../utils';

const variants = {
  default: 'bg-brown-50 text-brown-dark border border-brown-200',
  success: 'bg-green-50 text-success border border-green-200',
  error: 'bg-red-50 text-error border border-red-200',
  info: 'bg-gray-50 text-text-secondary border border-border',
  new: 'bg-brown text-white',
  sale: 'bg-error text-white',
};

export default function Badge({ children, variant = 'default', className = '' }) {
  return (
    <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium font-sans tracking-wide', variants[variant], className)}>
      {children}
    </span>
  );
}

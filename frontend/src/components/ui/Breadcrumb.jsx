import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function Breadcrumb({ items }) {
  return (
    <nav className="flex items-center gap-2 text-xs font-sans text-text-secondary">
      {items.map((item, idx) => (
        <span key={idx} className="flex items-center gap-2">
          {idx > 0 && <ChevronRight size={12} className="text-border" />}
          {item.href && idx < items.length - 1 ? (
            <Link to={item.href} className="hover:text-brown transition-colors">{item.label}</Link>
          ) : (
            <span className={idx === items.length - 1 ? 'text-text-primary font-medium' : ''}>
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}

import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-bg-secondary border-t border-border mt-auto">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="font-serif text-2xl text-text-primary">Clouzie</Link>
            <p className="mt-4 text-sm text-text-secondary leading-relaxed font-sans max-w-xs">
              Curated ladies' dresses for the modern woman. Premium quality, thoughtful design.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="w-9 h-9 flex items-center justify-center rounded-full border border-border text-text-secondary hover:text-brown hover:border-brown transition-colors">
                <Mail size={16} />
              </a>
              <a href="#" className="w-9 h-9 flex items-center justify-center rounded-full border border-border text-text-secondary hover:text-brown hover:border-brown transition-colors">
                <Phone size={16} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-xs font-medium font-sans tracking-[0.15em] uppercase text-text-primary mb-5">Shop</h4>
            <ul className="flex flex-col gap-3 text-sm font-sans text-text-secondary">
              {['New Arrivals', 'Midi Dresses', 'Maxi Dresses', 'Evening Dresses', 'Wrap Dresses'].map((l) => (
                <li key={l}>
                  <Link to="/collection" className="hover:text-brown transition-colors">{l}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-xs font-medium font-sans tracking-[0.15em] uppercase text-text-primary mb-5">Information</h4>
            <ul className="flex flex-col gap-3 text-sm font-sans text-text-secondary">
              {['About Us', 'Size Guide', 'Sustainability', 'Care Instructions', 'Blog'].map((l) => (
                <li key={l}><a href="#" className="hover:text-brown transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-xs font-medium font-sans tracking-[0.15em] uppercase text-text-primary mb-5">Support</h4>
            <ul className="flex flex-col gap-3 text-sm font-sans text-text-secondary">
              {['Contact Us', 'Shipping Policy', 'Returns & Exchanges', 'Track Your Order', 'FAQ'].map((l) => (
                <li key={l}><a href="#" className="hover:text-brown transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-secondary font-sans">
            © {new Date().getFullYear()} Clouzie. All rights reserved.
          </p>
          <p className="text-xs text-text-secondary font-sans">
            Free shipping on orders over $120 · Easy 30-day returns
          </p>
        </div>
      </div>
    </footer>
  );
}

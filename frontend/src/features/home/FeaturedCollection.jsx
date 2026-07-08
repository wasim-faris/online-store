import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getFeaturedProducts } from '../../data/mockData';
import ProductCard from '../../components/ui/ProductCard';
import SectionTitle from '../../components/ui/SectionTitle';
import { StaggerContainer, StaggerItem, FadeUp } from '../../components/animations';

export default function FeaturedCollection() {
  const products = getFeaturedProducts().slice(0, 4);
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <FadeUp>
            <SectionTitle eyebrow="Curated for You" title="Featured Collection" />
          </FadeUp>
          <FadeUp delay={0.1}>
            <Link to="/collection" className="inline-flex items-center gap-2 text-sm font-sans text-brown hover:text-brown-dark transition-colors group">
              View All
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </FadeUp>
        </div>
        <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
          {products.map((p) => (
            <StaggerItem key={p.id}>
              <ProductCard product={p} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

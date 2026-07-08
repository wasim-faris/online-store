import { useParams, Navigate, Link } from 'react-router-dom';
import { getProductById, getRelatedProducts } from '../data/mockData';
import { PageTransition, FadeUp, StaggerContainer, StaggerItem } from '../components/animations';
import ProductFeature from '../features/product/ProductFeature';
import Breadcrumb from '../components/ui/Breadcrumb';
import SectionTitle from '../components/ui/SectionTitle';
import ProductCard from '../components/ui/ProductCard';

export default function ProductPage() {
  const { id } = useParams();
  const product = getProductById(id);

  if (!product) return <Navigate to="/collection" replace />;

  const related = getRelatedProducts(id, 4);

  return (
    <PageTransition>
      <div className="bg-bg-secondary py-6 border-b border-border">
        <div className="container-custom">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Collection', href: '/collection' },
              { label: product.name }
            ]}
          />
        </div>
      </div>
      
      <div className="container-custom py-12 md:py-16">
        <FadeUp>
          <ProductFeature product={product} />
        </FadeUp>
      </div>

      {/* Related Products */}
      <div className="bg-bg-secondary py-16">
        <div className="container-custom">
          <FadeUp>
            <SectionTitle eyebrow="You Might Also Like" title="Complete the Look" />
          </FadeUp>
          <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
            {related.map((p) => (
              <StaggerItem key={p.id}>
                <ProductCard product={p} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </PageTransition>
  );
}

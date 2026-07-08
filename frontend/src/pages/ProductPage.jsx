import { useParams, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { productService } from '../services/productService';
import { useAsync } from '../hooks/useAsync';
import { PageTransition, FadeUp, StaggerContainer, StaggerItem } from '../components/animations';
import ProductFeature from '../features/product/ProductFeature';
import Breadcrumb from '../components/ui/Breadcrumb';
import SectionTitle from '../components/ui/SectionTitle';
import ProductCard from '../components/ui/ProductCard';
import LoadingSkeleton, { ProductCardSkeleton } from '../components/ui/LoadingSkeleton';

export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: product, loading, error } = useAsync(
    () => productService.getProductById(id),
    [id]
  );

  const { data: related, loading: relatedLoading } = useAsync(
    () => productService.getRelatedProducts(id, 4),
    [id]
  );

  useEffect(() => {
    if (error) navigate('/collection', { replace: true });
  }, [error, navigate]);

  if (loading) {
    return (
      <PageTransition>
        <div className="bg-bg-secondary py-6 border-b border-border">
          <div className="container-custom">
            <LoadingSkeleton className="h-4 w-64 rounded" />
          </div>
        </div>
        <div className="container-custom py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
            <LoadingSkeleton className="w-full aspect-[3/4] rounded-card" />
            <div className="flex flex-col gap-5">
              <LoadingSkeleton className="h-8 w-3/4 rounded" />
              <LoadingSkeleton className="h-6 w-1/4 rounded" />
              <LoadingSkeleton className="h-24 w-full rounded" />
              <LoadingSkeleton className="h-12 w-full rounded" />
            </div>
          </div>
        </div>
      </PageTransition>
    );
  }

  if (!product) return null;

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
          {relatedLoading ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
              {Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)}
            </div>
          ) : (
            <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
              {(related || []).map((p) => (
                <StaggerItem key={p.id}>
                  <ProductCard product={p} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          )}
        </div>
      </div>
    </PageTransition>
  );
}

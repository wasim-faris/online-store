import { PageTransition } from '../components/animations';
import CollectionFeature from '../features/collection/CollectionFeature';
import Breadcrumb from '../components/ui/Breadcrumb';

export default function CollectionPage() {
  return (
    <PageTransition>
      <div className="bg-bg-secondary py-6 border-b border-border">
        <div className="container-custom">
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Collection' }]} />
        </div>
      </div>
      <CollectionFeature />
    </PageTransition>
  );
}

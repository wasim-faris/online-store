import { PageTransition } from '../components/animations';
import CartFeature from '../features/cart/CartFeature';

export default function CartPage() {
  return (
    <PageTransition>
      <CartFeature />
    </PageTransition>
  );
}

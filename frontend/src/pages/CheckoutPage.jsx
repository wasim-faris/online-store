import { PageTransition } from '../components/animations';
import CheckoutFeature from '../features/checkout/CheckoutFeature';

export default function CheckoutPage() {
  return (
    <PageTransition>
      <CheckoutFeature />
    </PageTransition>
  );
}

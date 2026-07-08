import { PageTransition } from '../components/animations';
import OrdersFeature from '../features/orders/OrdersFeature';

export default function OrdersPage() {
  return (
    <PageTransition>
      <OrdersFeature />
    </PageTransition>
  );
}

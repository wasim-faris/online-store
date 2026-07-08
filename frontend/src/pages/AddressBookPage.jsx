import { PageTransition } from '../components/animations';
import AddressFeature from '../features/address/AddressFeature';

export default function AddressBookPage() {
  return (
    <PageTransition>
      <AddressFeature />
    </PageTransition>
  );
}

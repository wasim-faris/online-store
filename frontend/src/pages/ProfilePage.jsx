import { PageTransition } from '../components/animations';
import ProfileFeature from '../features/profile/ProfileFeature';

export default function ProfilePage() {
  return (
    <PageTransition>
      <ProfileFeature />
    </PageTransition>
  );
}

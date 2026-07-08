import HeroBanner from '../features/home/HeroBanner';
import FeaturedCollection from '../features/home/FeaturedCollection';
import NewArrivals from '../features/home/NewArrivals';
import WhyChoose from '../features/home/WhyChoose';
import Testimonials from '../features/home/Testimonials';
import Newsletter from '../features/home/Newsletter';
import { PageTransition } from '../components/animations';

export default function HomePage() {
  return (
    <PageTransition>
      <HeroBanner />
      <FeaturedCollection />
      <WhyChoose />
      <NewArrivals />
      <Testimonials />
      <Newsletter />
    </PageTransition>
  );
}


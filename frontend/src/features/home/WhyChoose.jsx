import { Truck, RotateCcw, Shield, Sparkles } from 'lucide-react';
import SectionTitle from '../../components/ui/SectionTitle';
import { FadeUp, StaggerContainer, StaggerItem } from '../../components/animations';

const reasons = [
  {
    icon: <Sparkles size={22} className="text-brown" />,
    title: 'Premium Quality',
    desc: 'Every piece is carefully selected from trusted artisan suppliers using only the finest fabrics.',
  },
  {
    icon: <Truck size={22} className="text-brown" />,
    title: 'Free Shipping',
    desc: 'Complimentary delivery on all orders over $120, with express options available nationwide.',
  },
  {
    icon: <RotateCcw size={22} className="text-brown" />,
    title: 'Easy Returns',
    desc: 'Not in love? Return within 30 days for a full refund. No questions asked.',
  },
  {
    icon: <Shield size={22} className="text-brown" />,
    title: 'Secure Checkout',
    desc: 'Your payment information is always encrypted and protected with industry-standard security.',
  },
];

export default function WhyChoose() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <FadeUp className="text-center mb-16">
          <SectionTitle
            eyebrow="Why Clouzie"
            title="Designed Around You"
            subtitle="We believe every woman deserves to feel beautiful and confident every day."
            center
          />
        </FadeUp>
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((r) => (
            <StaggerItem key={r.title}>
              <div className="text-center flex flex-col items-center gap-5 p-6 rounded-card border border-border hover:border-brown/30 hover:shadow-card transition-all duration-300">
                <div className="w-14 h-14 rounded-full bg-brown-50 flex items-center justify-center flex-shrink-0">
                  {r.icon}
                </div>
                <div>
                  <h3 className="font-serif text-lg text-text-primary mb-2">{r.title}</h3>
                  <p className="text-sm text-text-secondary font-sans leading-relaxed">{r.desc}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

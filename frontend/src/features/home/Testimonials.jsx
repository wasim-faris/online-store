import { testimonials } from '../../data/mockData';
import SectionTitle from '../../components/ui/SectionTitle';
import { FadeUp, StaggerContainer, StaggerItem } from '../../components/animations';

function StarRow({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map((s) => (
        <span key={s} className={`text-sm ${s <= rating ? 'text-brown' : 'text-border'}`}>★</span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="section-padding bg-bg-secondary">
      <div className="container-custom">
        <FadeUp className="text-center mb-16">
          <SectionTitle
            eyebrow="What Our Customers Say"
            title="Real Reviews, Real Women"
            center
          />
        </FadeUp>
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <StaggerItem key={t.id}>
              <div className="card-base p-8 flex flex-col gap-5 h-full">
                <StarRow rating={t.rating} />
                <blockquote className="font-serif text-text-primary text-base leading-relaxed flex-1">
                  "{t.text}"
                </blockquote>
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="w-10 h-10 rounded-full bg-brown flex items-center justify-center text-white text-xs font-medium font-sans flex-shrink-0">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-medium font-sans text-text-primary">{t.name}</p>
                    <p className="text-xs text-text-secondary font-sans">{t.location}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

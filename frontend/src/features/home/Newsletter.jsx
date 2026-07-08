import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { FadeUp } from '../../components/animations';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <section className="section-padding bg-brown-dark">
      <div className="container-custom text-center max-w-2xl mx-auto">
        <FadeUp>
          <p className="text-xs font-sans font-medium tracking-[0.2em] uppercase text-brown-light mb-4">
            Join the Community
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-white mb-4">
            Be the First to Know
          </h2>
          <p className="text-white/70 font-sans text-base mb-10 leading-relaxed">
            Subscribe for exclusive early access to new collections, styling tips, and members-only offers.
          </p>
        </FadeUp>
        <FadeUp delay={0.15}>
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-3 text-white"
            >
              <CheckCircle size={40} className="text-brown-light" />
              <p className="font-serif text-xl">You're on the list!</p>
              <p className="text-white/70 font-sans text-sm">Welcome to the Clouzie community. Watch your inbox.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="flex-1 px-5 py-4 bg-white/10 border border-white/20 text-white placeholder:text-white/50 font-sans text-sm focus:outline-none focus:border-white/50 rounded-sm transition-colors"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-white text-text-primary px-6 py-4 font-sans font-medium text-sm tracking-wide hover:bg-brown-light transition-colors group whitespace-nowrap rounded-sm"
              >
                Subscribe
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </form>
          )}
        </FadeUp>
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { PageTransition } from '../components/animations';
import Button from '../components/common/Button';

export default function OrderSuccessPage() {
  return (
    <PageTransition>
      <div className="container-custom py-24 min-h-[70vh] flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.1 }}
          className="mb-8"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-success/20 rounded-full animate-ping" />
            <div className="w-24 h-24 bg-success/10 rounded-full flex items-center justify-center relative z-10">
              <CheckCircle size={48} className="text-success" />
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="max-w-md"
        >
          <h1 className="font-serif text-4xl text-text-primary mb-4">Order Confirmed</h1>
          <p className="text-text-secondary font-sans leading-relaxed mb-8">
            Thank you for shopping with Clouzie. Your order has been successfully placed. We've sent a confirmation email with your order details.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={() => window.location.href = '/orders'} variant="secondary">
              View Order
            </Button>
            <Button onClick={() => window.location.href = '/collection'}>
              Continue Shopping
            </Button>
          </div>
        </motion.div>
      </div>
    </PageTransition>
  );
}

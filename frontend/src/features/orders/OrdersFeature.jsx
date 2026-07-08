import { useState } from 'react';
import { motion } from 'framer-motion';
import { Package, ChevronDown, ExternalLink } from 'lucide-react';
import { orderService } from '../../services/orderService';
import { useAsync } from '../../hooks/useAsync';
import { formatPrice, formatDate } from '../../utils';
import SectionTitle from '../../components/ui/SectionTitle';
import Badge from '../../components/common/Badge';
import LoadingSkeleton from '../../components/ui/LoadingSkeleton';

export default function OrdersFeature() {
  const [expanded, setExpanded] = useState(null);
  const { data: orders, loading, error } = useAsync(
    () => orderService.getOrders(),
    []
  );

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Delivered': return <Badge variant="success">Delivered</Badge>;
      case 'Shipped': return <Badge variant="info">Shipped</Badge>;
      case 'Processing': return <Badge variant="default">Processing</Badge>;
      default: return <Badge>{status}</Badge>;
    }
  };

  if (loading) {
    return (
      <div className="container-custom py-12 md:py-16 max-w-4xl">
        <SectionTitle title="Order History" />
        <div className="flex flex-col gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <LoadingSkeleton key={i} className="h-24 rounded-sm" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-custom py-24 text-center">
        <p className="font-serif text-2xl text-text-primary mb-2">Unable to load orders</p>
        <p className="text-sm font-sans text-text-secondary">{error}</p>
      </div>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="container-custom py-24 text-center">
        <div className="w-20 h-20 bg-brown-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <Package size={32} className="text-brown" />
        </div>
        <SectionTitle title="No Orders Yet" subtitle="When you place orders, they will appear here." center />
      </div>
    );
  }

  return (
    <div className="container-custom py-12 md:py-16 max-w-4xl">
      <SectionTitle title="Order History" />
      
      <div className="flex flex-col gap-6">
        {orders.map((order) => (
          <div key={order.id} className="card-base overflow-hidden">
            {/* Header */}
            <div 
              className="p-6 flex flex-wrap items-center justify-between gap-4 cursor-pointer hover:bg-bg-secondary transition-colors"
              onClick={() => setExpanded(expanded === order.id ? null : order.id)}
            >
              <div className="flex flex-wrap items-center gap-x-8 gap-y-2 flex-1">
                <div>
                  <p className="text-xs font-sans text-text-secondary uppercase tracking-wider mb-1">Order Number</p>
                  <p className="font-sans font-medium text-text-primary">{order.id}</p>
                </div>
                <div>
                  <p className="text-xs font-sans text-text-secondary uppercase tracking-wider mb-1">Date Placed</p>
                  <p className="font-sans font-medium text-text-primary">{formatDate(order.date)}</p>
                </div>
                <div>
                  <p className="text-xs font-sans text-text-secondary uppercase tracking-wider mb-1">Total</p>
                  <p className="font-sans font-medium text-text-primary">{formatPrice(order.total)}</p>
                </div>
                <div className="ml-auto md:ml-0 md:mr-auto">
                  {getStatusBadge(order.status)}
                </div>
              </div>
              <ChevronDown size={20} className={`text-text-secondary transition-transform ${expanded === order.id ? 'rotate-180' : ''}`} />
            </div>

            {/* Details */}
            {expanded === order.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="border-t border-border bg-bg-secondary/50"
              >
                <div className="p-6">
                  <h4 className="font-serif text-lg text-text-primary mb-4">Items in this order</h4>
                  <div className="flex flex-col gap-4">
                    {(order.items || []).map((item, idx) => (
                      <div key={idx} className="flex gap-4 items-center bg-white p-4 rounded-sm border border-border">
                        <img src={item.image} alt={item.name} className="w-16 h-20 object-cover rounded-sm" />
                        <div className="flex-1">
                          <p className="font-sans font-medium text-text-primary">{item.name}</p>
                          <p className="text-sm font-sans text-text-secondary mt-1">Size: {item.size} | Qty: {item.qty}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-sans font-medium text-text-primary">{formatPrice(item.price)}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {order.trackingNumber && (
                    <div className="mt-6 flex items-center justify-between bg-white p-4 rounded-sm border border-border">
                      <div>
                        <p className="text-sm font-sans font-medium text-text-primary mb-1">Tracking Information</p>
                        <p className="text-sm font-sans text-text-secondary">{order.trackingNumber}</p>
                      </div>
                      <button className="text-brown hover:text-brown-dark transition-colors flex items-center gap-1.5 text-sm font-sans font-medium">
                        Track Order <ExternalLink size={14} />
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

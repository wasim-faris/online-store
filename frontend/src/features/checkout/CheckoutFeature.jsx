import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { useToast } from '../../contexts/ToastContext';
import { formatPrice } from '../../utils';
import { orderService } from '../../services/orderService';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import SectionTitle from '../../components/ui/SectionTitle';

export default function CheckoutFeature() {
  const { state, dispatch, totalPrice } = useCart();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // Use a ref to collect form values on submit without uncontrolled re-renders
  const formRef = useRef(null);

  useEffect(() => {
    if (state.items.length === 0) {
      navigate('/cart');
    }
  }, [state.items.length, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(formRef.current);
    const shipping = totalPrice >= 120 ? 0 : 9.99;

    const orderData = {
      name: `${fd.get('firstName')} ${fd.get('lastName')}`,
      phone: fd.get('phone'),
      address: fd.get('address'),
      city: fd.get('city'),
      province: fd.get('province'),
      postalCode: fd.get('postalCode'),
      country: fd.get('country'),
      items: state.items.map(i => ({
        productId: i.id,
        name: i.name,
        size: i.size,
        qty: i.qty,
        price: i.price,
        image: i.image,
      })),
      total: totalPrice + shipping,
    };

    try {
      await orderService.createOrder(orderData);
      dispatch({ type: 'CLEAR' });
      navigate('/order-success');
    } catch (err) {
      console.error('[Checkout] createOrder failed:', err.message);
      addToast('Failed to place order. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const shipping = totalPrice >= 120 ? 0 : 9.99;
  const finalTotal = totalPrice + shipping;

  return (
    <div className="container-custom py-12 md:py-16">
      <SectionTitle title="Checkout" />
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
        <div className="lg:col-span-7 xl:col-span-8">
          <form id="checkout-form" ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-10">
            {/* Contact Info */}
            <div>
              <h3 className="font-serif text-xl text-text-primary mb-6 pb-2 border-b border-border">1. Contact Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Input label="First Name" name="firstName" required />
                <Input label="Last Name" name="lastName" required />
                <Input label="Email Address" name="email" type="email" required className="md:col-span-2" />
                <Input label="Phone Number" name="phone" type="tel" required className="md:col-span-2" />
              </div>
            </div>

            {/* Shipping Address */}
            <div>
              <h3 className="font-serif text-xl text-text-primary mb-6 pb-2 border-b border-border">2. Shipping Address</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Input label="Street Address" name="address" required className="md:col-span-2" />
                <Input label="Apartment, suite, etc. (optional)" name="apartment" className="md:col-span-2" />
                <Input label="City" name="city" required />
                <Input label="State / Province" name="province" required />
                <Input label="Postal Code" name="postalCode" required />
                <Input label="Country" name="country" defaultValue="United States" required />
              </div>
            </div>

            {/* Payment */}
            <div>
              <h3 className="font-serif text-xl text-text-primary mb-6 pb-2 border-b border-border">3. Payment Method</h3>
              <div className="border border-brown rounded-sm p-4 bg-brown-50 flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-3">
                  <input type="radio" checked readOnly className="w-4 h-4 accent-brown" />
                  <span className="font-sans text-sm font-medium text-text-primary">Cash on Delivery</span>
                </div>
                <span className="text-xs text-brown-dark font-sans bg-white px-2 py-1 rounded">Pay at doorstep</span>
              </div>
              <p className="text-xs text-text-secondary mt-3 font-sans">
                Credit card payment is currently disabled for this demo. Please use Cash on Delivery.
              </p>
            </div>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-5 xl:col-span-4">
          <div className="bg-bg-secondary p-6 md:p-8 rounded-sm sticky top-24">
            <h3 className="font-serif text-xl text-text-primary mb-6">Order Summary</h3>
            
            <div className="flex flex-col gap-4 mb-6 max-h-[300px] overflow-y-auto pr-2">
              {state.items.map(item => (
                <div key={`${item.id}-${item.size}`} className="flex gap-4">
                  <div className="relative">
                    <img src={item.image} alt={item.name} className="w-16 h-20 object-cover rounded-sm" />
                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-text-secondary text-white text-[10px] flex items-center justify-center rounded-full">
                      {item.qty}
                    </span>
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <h4 className="text-sm font-sans text-text-primary line-clamp-1">{item.name}</h4>
                    <p className="text-xs text-text-secondary font-sans mt-0.5">Size: {item.size}</p>
                    <p className="text-sm font-medium text-text-primary mt-1">{formatPrice(item.price)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3 mb-6 pt-6 border-t border-border">
              <div className="flex justify-between text-sm font-sans text-text-secondary">
                <span>Subtotal</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-sm font-sans text-text-secondary">
                <span>Shipping</span>
                <span>{shipping === 0 ? <span className="text-success">Free</span> : formatPrice(shipping)}</span>
              </div>
            </div>

            <div className="flex justify-between items-center mb-8 pt-4 border-t border-border">
              <span className="font-serif text-lg text-text-primary">Total</span>
              <span className="font-sans text-xl font-medium text-text-primary">{formatPrice(finalTotal)}</span>
            </div>

            <Button 
              type="submit" 
              form="checkout-form" 
              fullWidth 
              size="lg" 
              loading={loading}
            >
              Place Order
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

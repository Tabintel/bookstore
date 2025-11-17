import { useNavigate } from 'react-router';
import { useCart } from '../contexts/CartContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

export default function Checkout() {
  const { total, clearCart } = useCart();
  const navigate = useNavigate();

  const handlePlaceOrder = () => {
    clearCart();
    navigate('/order/123');
  };

  return (
    <div className="min-h-screen bg-(--color-background) py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="heading-xl text-(--color-primary) mb-8">Checkout</h1>

        <div className="bg-(--color-surface) rounded-lg shadow-sm p-8">
          <div className="space-y-6">
            <div>
              <h2 className="heading-md text-(--color-primary) mb-4">Shipping Address</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <Input label="Full Name" placeholder="John Doe" />
                <Input label="Phone" placeholder="+1 234 567 8900" />
                <Input label="Street Address" placeholder="123 Main St" className="md:col-span-2" />
                <Input label="City" placeholder="New York" />
                <Input label="State" placeholder="NY" />
                <Input label="ZIP Code" placeholder="10001" />
                <Input label="Country" placeholder="United States" />
              </div>
            </div>

            <div>
              <h2 className="heading-md text-(--color-primary) mb-4">Payment Method</h2>
              <div className="space-y-4">
                <Input label="Card Number" placeholder="1234 5678 9012 3456" />
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Expiry Date" placeholder="MM/YY" />
                  <Input label="CVV" placeholder="123" />
                </div>
              </div>
            </div>

            <div className="border-t border-(--color-border) pt-6">
              <div className="flex justify-between mb-4">
                <span className="heading-md text-(--color-primary)">Total</span>
                <span className="heading-md text-(--color-primary)">
                  ${(total + 5 + total * 0.1).toFixed(2)}
                </span>
              </div>
              <Button
                onClick={handlePlaceOrder}
                variant="primary"
                className="w-full"
              >
                Place Order
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
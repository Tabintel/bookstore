import { Link } from 'react-router';
import { CheckCircle } from 'lucide-react';
import Button from '../components/ui/Button';

export default function OrderConfirmation() {
  return (
    <div className="min-h-screen bg-(--color-background) flex items-center justify-center">
      <div className="text-center max-w-md">
        <CheckCircle className="w-24 h-24 text-(--color-success) mx-auto mb-6" />
        <h1 className="heading-xl text-(--color-primary) mb-4">Order Confirmed!</h1>
        <p className="body-lg text-(--color-text-muted) mb-8">
          Thank you for your purchase. Your order has been confirmed and will be shipped soon.
        </p>
        <div className="flex gap-4 justify-center">
          <Link to="/dashboard">
            <Button variant="primary">Go to Dashboard</Button>
          </Link>
          <Link to="/browse">
            <Button variant="ghost">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
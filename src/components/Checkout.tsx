import { useState } from 'react';
import { X, CheckCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { CartItem } from '../types';

interface CheckoutProps {
  items: CartItem[];
  total: number;
  onClose: () => void;
  onSuccess: () => void;
}

export default function Checkout({ items, total, onClose, onSuccess }: CheckoutProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '', // simple Adresse field
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    // Prepare order items as a string
    const orderItems = items
      .map(item => `${item.product.name} × ${item.quantity} - ${item.product.price * item.quantity} TND`)
      .join('\n');

    const emailParams = {
      to_email: 'azertyuiopwxcvbnamoun@gmail.com', // your email
      name: formData.name,
      phone: formData.phone,
      address: formData.address,
      items: orderItems,
      total: total,
      reply_to: formData.email || 'noreply@la9ta.com',
    };

    try {
      await emailjs.send(
        'service_m7wzdhx',    // replace with your Service ID
        'template_kb4ntjs',   // replace with your Template ID
        emailParams,
        'neV2zqUQaeac61msT'  // replace with your Public Key
      );
      setIsSuccess(true);
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 3000);
    } catch (err) {
      setError('Failed to send order. Please try again or contact us directly.');
      console.error('EmailJS error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-6">
        <div className="bg-white p-12 max-w-md text-center">
          <CheckCircle size={64} className="text-green-600 mx-auto mb-6" />
          <h2 className="text-2xl font-bold mb-4">Order Confirmed!</h2>
          <p className="text-neutral-600">
            Thank you for your order. We'll contact you shortly to confirm the details.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-neutral-200 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-wide">Checkout</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-neutral-100 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-8">
            <h3 className="font-medium mb-4">Order Summary</h3>
            <div className="space-y-2 mb-4">
              {items.map(item => (
                <div key={item.product.id} className="flex justify-between text-sm">
                  <span className="text-neutral-600">
                    {item.product.name} × {item.quantity}
                  </span>
                  <span className="font-medium">
                    {item.product.price * item.quantity} TND
                  </span>
                </div>
              ))}
            </div>
            <div className="flex justify-between font-bold text-lg border-t border-neutral-200 pt-4">
              <span>Total</span>
              <span>{total} TND</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-neutral-900 mb-2">
                Nom *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border border-neutral-300 focus:border-neutral-900 focus:outline-none"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-900 mb-2">
                Téléphone *
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 border border-neutral-300 focus:border-neutral-900 focus:outline-none"
                placeholder="+216 XX XXX XXX"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-900 mb-2">
                Adresse *
              </label>
              <input
                type="text"
                required
                value={formData.address}
                onChange={e => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-4 py-3 border border-neutral-300 focus:border-neutral-900 focus:outline-none"
                placeholder="Enter your address"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-900 mb-2">
                Email (Optional)
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border border-neutral-300 focus:border-neutral-900 focus:outline-none"
                placeholder="your@email.com"
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-neutral-900 text-white py-4 text-sm tracking-wide font-medium hover:bg-neutral-800 transition-colors disabled:bg-neutral-400 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'PROCESSING...' : 'CONFIRM ORDER'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

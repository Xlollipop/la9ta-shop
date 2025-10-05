import { Minus, Plus, Trash2, X } from 'lucide-react';
import { CartItem } from '../types';

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
  onClose: () => void;
}

export default function Cart({ items, onUpdateQuantity, onRemoveItem, onCheckout, onClose }: CartProps) {
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-neutral-200 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-wide">Your Cart</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-neutral-100 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-neutral-600 mb-4">Your cart is empty</p>
              <button
                onClick={onClose}
                className="text-neutral-900 underline hover:no-underline"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-6 mb-8">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-4">
                    <img
                      src={item.product.images.front}
                      alt={item.product.name}
                      className="w-24 h-24 object-cover bg-neutral-100"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium text-neutral-900 mb-1">
                        {item.product.name}
                      </h3>
                      <p className="text-neutral-600 text-sm mb-3">
                        {item.product.price} TND
                      </p>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center border border-neutral-300">
                          <button
                            onClick={() =>
                              onUpdateQuantity(item.product.id, Math.max(1, item.quantity - 1))
                            }
                            className="p-1 hover:bg-neutral-100"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="px-3 text-sm">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1 hover:bg-neutral-100"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-neutral-900">
                        {item.product.price * item.quantity} TND
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-neutral-200 pt-6">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-lg font-medium">Total</span>
                  <span className="text-2xl font-bold">{total} TND</span>
                </div>
                <button
                  onClick={onCheckout}
                  className="w-full bg-neutral-900 text-white py-4 text-sm tracking-wide font-medium hover:bg-neutral-800 transition-colors"
                >
                  PROCEED TO CHECKOUT
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

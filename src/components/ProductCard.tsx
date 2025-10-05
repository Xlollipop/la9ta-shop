import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1);
  const [showBack, setShowBack] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="group">
      <div
        className="relative aspect-square bg-neutral-100 overflow-hidden cursor-pointer mb-4"
        onMouseEnter={() => setShowBack(true)}
        onMouseLeave={() => setShowBack(false)}
      >
        <img
          src={product.images.front}
          alt={`${product.name} front`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            showBack ? 'opacity-0' : 'opacity-100'
          }`}
        />
        <img
          src={product.images.back}
          alt={`${product.name} back`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            showBack ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      <div className="space-y-3">
        <div>
          <h3 className="text-lg font-medium text-neutral-900">{product.name}</h3>
          <p className="text-neutral-600">{product.price} TND</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center border border-neutral-300">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="p-2 hover:bg-neutral-100 transition-colors"
            >
              <Minus size={16} />
            </button>
            <span className="px-4 text-sm font-medium">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="p-2 hover:bg-neutral-100 transition-colors"
            >
              <Plus size={16} />
            </button>
          </div>

          <button
            onClick={handleAddToCart}
            className={`flex-1 py-2 px-4 text-sm tracking-wide transition-all ${
              isAdded
                ? 'bg-green-600 text-white'
                : 'bg-neutral-900 text-white hover:bg-neutral-800'
            }`}
          >
            {isAdded ? 'ADDED!' : 'ADD TO CART'}
          </button>
        </div>
      </div>
    </div>
  );
}

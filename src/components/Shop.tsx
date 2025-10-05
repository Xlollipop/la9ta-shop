import ProductCard from './ProductCard';
import { Product } from '../types';

interface ShopProps {
  products: Product[];
  onAddToCart: (product: Product, quantity: number) => void;
}

export default function Shop({ products, onAddToCart }: ShopProps) {
  return (
    <section className="min-h-screen py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-wider text-neutral-900 mb-4">
            Our Collection
          </h2>
          <p className="text-neutral-600 tracking-wide">
            Handcrafted pieces designed just for you
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

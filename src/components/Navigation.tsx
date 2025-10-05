import { ShoppingCart } from 'lucide-react';

interface NavigationProps {
  cartCount: number;
  onNavigate: (section: string) => void;
  currentSection: string;
}

export default function Navigation({ cartCount, onNavigate, currentSection }: NavigationProps) {
  const sections = ['Home', 'Shop', 'About', 'Contact'];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => onNavigate('Home')}
            className="text-2xl font-bold tracking-wider text-neutral-900 hover:text-neutral-600 transition-colors"
          >
            LA9TA
          </button>

          <div className="flex items-center gap-8">
            {sections.map((section) => (
              <button
                key={section}
                onClick={() => onNavigate(section)}
                className={`text-sm tracking-wide transition-colors ${
                  currentSection === section
                    ? 'text-neutral-900 font-medium'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                {section}
              </button>
            ))}

            <button
              onClick={() => onNavigate('Cart')}
              className="relative p-2 hover:bg-neutral-100 rounded-full transition-colors"
            >
              <ShoppingCart size={20} className="text-neutral-900" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-neutral-900 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

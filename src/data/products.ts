import { Product } from '../types';

import tshirt1Front from '../images/tshirt1-a.jpeg';
import tshirt1Back from '../images/tshirt1-b.jpeg';
import tshirt2Front from '../images/tshirt2-a.jpg';
import tshirt2Back from '../images/tshirt2-b.jpg';
import tshirt3Front from '../images/tshirt3-a.jpg';
import tshirt3Back from '../images/tshirt3-b.jpg';
export const products: Product[] = [
  {
    id: '1',
    name: 'Classic T-Shirt - White',
    price: 59,
    images: {
      front: tshirt1Front,
      back: tshirt1Back,
    },
  },
  {
    id: '2',
    name: 'Classic T-Shirt - Black',
    price: 59,
    images: {
      front: tshirt2Front,
      back: tshirt2Back,
    },
  },
  {
    id: '3',
    name: 'Classic T-Shirt - Beige',
    price: 59,
    images: {
      front: tshirt3Front,
      back: tshirt3Back,
    },
  },
];

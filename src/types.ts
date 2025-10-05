export interface Product {
  id: string;
  name: string;
  price: number;
  images: {
    front: string;
    back: string;
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderDetails {
  customerName: string;
  phone: string;
  email?: string;
  items: CartItem[];
  total: number;
}

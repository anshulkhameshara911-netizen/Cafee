export type Category = 'Espresso' | 'Cappuccino' | 'Latte' | 'Cold Coffee' | 'Tea' | 'Desserts' | 'Special Drinks';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: Category;
  description: string;
  rating: number;
  ingredients: string[];
  image: string;
  isSpecial?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
export type PaymentMethod = 'cash' | 'card' | 'online';

export interface Order {
  id?: string;
  items: CartItem[];
  total: number;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  type: 'takeaway' | 'delivery' | 'dine-in';
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  createdAt: any;
  notes?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  address?: string;
  preferences?: {
    favoriteDrink?: string;
    notificationsEnabled: boolean;
  };
}

export interface LoyaltyCard {
  punches: number;
  maxPunches: number;
  reward: string;
}

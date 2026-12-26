export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phoneNumber: string;
}

export interface AuthResponse {
  accessToken: string;
  userId: string;
  fullName: string;
  email: string;
  role: string;
}

export interface AuthUser {
  userId: string;
  fullName: string;
  email: string;
  role: string;
}

export interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (data: LoginRequest) => Promise<void>;
  register: (data: RegisterRequest) => Promise<void>;
  logout: () => void;
}

export interface Category {
  id: string;
  categoryName: string;
  status: number;
  products?: Product[];
}

export interface Product {
  id: string;
  image: string;
  imageList?: string[] | null;
  title: string;
  description: string;
  categoryId: string;
  categoryName: string;
  complexId?: string | null;
  complexTitle?: string | null;
  price: number;
  stock: number;
  hasDiscount: boolean;
  discountPrice?: number | null;
}

export interface Complex {
  id: string;
  image: string;
  title: string;
  city: string;
  description: string;
  products: Product[];
}

export interface Basket {
  id: string;
  totalPrice: number;
  items: BasketItem[];
}

export interface BasketItem {
  id: string;
  image: string
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  total: number;
}

export interface AddBasketItemRequest {
  productId: string;
  quantity: number;
}

export interface UpdateBasketItemRequest {
  id: string; // آیدی BasketItem، نه Product
  quantity: number;
}
export interface User {
  id: string;
  username: string;
  email: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface Book {
  id: string;
  title: string;
  description: string;
  price: number;
  coverImage: string;
  pdfFile: string;
  category: string;
  author: string;
  createdAt: string;
}

export interface Order {
  id: string;
  userId: string;
  bookId: string;
  book: Book;
  status: 'pending' | 'completed' | 'failed';
  paymentMethod: string;
  totalAmount: number;
  createdAt: string;
}

export interface CartItem {
  book: Book;
  quantity: number;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface ThemeContextType {
  isDark: boolean;
  toggleTheme: () => void;
}
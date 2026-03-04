export type Category = 'Food' | 'Transport' | 'Subscriptions' | 'Utilities' | 'Shopping' | 'Others'| 'Freelance' | 'Salary';

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  date: string;
  category: Category;
  type: 'expense' | 'income';
}

export interface Budget {
  category: Category;
  limit: number;
  spent: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

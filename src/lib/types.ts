export type Transaction = {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
};

export type Account = {
    id: string;
    name: string;
    type: 'Bank' | 'Cash' | 'Wallet' | 'Credit Card';
    balance: number;
}

export type Budget = {
  id: string;
  category: string;
  limit: number;
  spent: number;
};

export type Goal = {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
};

export type Category = 'Groceries' | 'Transport' | 'Entertainment' | 'Housing' | 'Utilities' | 'Health' | 'Shopping' | 'Food & Drink' | 'Salary' | 'Freelance' | 'Other';

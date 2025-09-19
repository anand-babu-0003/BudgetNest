import type { Transaction, Budget, Goal, Category } from './types';

export const categories: Category[] = ['Groceries', 'Transport', 'Entertainment', 'Housing', 'Utilities', 'Health', 'Shopping', 'Food & Drink', 'Salary', 'Freelance', 'Other'];

export const transactions: Transaction[] = [
  { id: '1', date: '2024-07-20', description: 'Grocery Store', amount: 75.6, type: 'expense', category: 'Groceries' },
  { id: '2', date: '2024-07-20', description: 'Monthly Salary', amount: 3500, type: 'income', category: 'Salary' },
  { id: '3', date: '2024-07-19', description: 'Train ticket', amount: 22.5, type: 'expense', category: 'Transport' },
  { id: '4', date: '2024-07-18', description: 'Cinema tickets', amount: 30, type: 'expense', category: 'Entertainment' },
  { id: '5', date: '2024-07-18', description: 'Restaurant', amount: 55, type: 'expense', category: 'Food & Drink' },
  { id: '6', date: '2024-07-17', description: 'Freelance Project A', amount: 750, type: 'income', category: 'Freelance' },
  { id: '7', date: '2024-07-16', description: 'New shoes', amount: 120, type: 'expense', category: 'Shopping' },
  { id: '8', date: '2024-07-15', description: 'Electricity Bill', amount: 85, type: 'expense', category: 'Utilities' },
  { id: '9', date: '2024-07-14', description: 'Weekly Groceries', amount: 92.1, type: 'expense', category: 'Groceries' },
  { id: '10', date: '2024-07-12', description: 'Coffee shop', amount: 5.5, type: 'expense', category: 'Food & Drink' },
];

export const pastTransactionsForAI: { description: string; category: string; }[] = [
    { "description": "Trader Joe's", "category": "Groceries" },
    { "description": "Whole Foods Market", "category": "Groceries" },
    { "description": "Starbucks", "category": "Food & Drink" },
    { "description": "Netflix Subscription", "category": "Entertainment" },
    { "description": "Uber Ride", "category": "Transport" },
    { "description": "Shell Gas Station", "category": "Transport" },
    { "description": "H&M", "category": "Shopping" },
    { "description": "Amazon.com Purchase", "category": "Shopping" },
    { "description": "Con Edison Bill", "category": "Utilities" },
];

// Mock data for budgets and goals is now removed and will be fetched from Firestore.
export const budgets: Budget[] = [];
export const goals: Goal[] = [];

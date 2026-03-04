import { useMemo, useCallback } from 'react';
import { Transaction, Category, Budget } from '@/types';
import { useLocalStorage } from './useLocalStorage';

const DEFAULT_BUDGETS: Budget[] = [
  { category: 'Food', limit: 500, spent: 0 },
  { category: 'Transport', limit: 300, spent: 0 },
  { category: 'Subscriptions', limit: 100, spent: 0 },
  { category: 'Utilities', limit: 200, spent: 0 },
  { category: 'Shopping', limit: 400, spent: 0 },
  { category: 'Others', limit: 200, spent: 0 },
  { category: 'Freelance', limit: 1000, spent: 0 },
  { category: 'Salary', limit: 5000, spent: 0 },
];

const SAMPLE_TRANSACTIONS: Transaction[] = [
  { id: '1', title: 'Grocery Shopping', amount: 85.50, date: '2026-01-28', category: 'Food', type: 'expense' },
  { id: '2', title: 'Uber Ride', amount: 24.00, date: '2026-01-27', category: 'Transport', type: 'expense' },
  { id: '3', title: 'Netflix', amount: 15.99, date: '2026-01-25', category: 'Subscriptions', type: 'expense' },
  { id: '4', title: 'Electric Bill', amount: 120.00, date: '2026-01-24', category: 'Utilities', type: 'expense' },
  { id: '5', title: 'New Shoes', amount: 89.99, date: '2026-01-23', category: 'Shopping', type: 'expense' },
  { id: '6', title: 'Salary', amount: 5000.00, date: '2026-01-01', category: 'Food', type: 'income' },
  { id: '7', title: 'Freelance Work', amount: 800.00, date: '2026-01-15', category: 'Food', type: 'income' },
  { id: '8', title: 'Restaurant', amount: 65.00, date: '2026-01-20', category: 'Food', type: 'expense' },
  { id: '9', title: 'Gas', amount: 45.00, date: '2026-01-22', category: 'Transport', type: 'expense' },
  { id: '10', title: 'Amazon Purchase', amount: 150.00, date: '2026-01-26', category: 'Shopping', type: 'expense' },
];

export function useTransactions() {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('wealth_transactions', SAMPLE_TRANSACTIONS);
  const [budgets, setBudgets] = useLocalStorage<Budget[]>('wealth_budgets', DEFAULT_BUDGETS);

  const addTransaction = useCallback((transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: crypto.randomUUID(),
    };
    setTransactions(prev => [newTransaction, ...prev]);
  }, [setTransactions]);

  const deleteTransaction = useCallback((id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  }, [setTransactions]);

  const updateBudget = useCallback((category: Category, limit: number) => {
    setBudgets(prev => prev.map(b => 
      b.category === category ? { ...b, limit } : b
    ));
  }, [setBudgets]);

  const stats = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const monthlyTransactions = transactions.filter(t => {
      const transDate = new Date(t.date);
      return transDate.getMonth() === currentMonth && transDate.getFullYear() === currentYear;
    });

    const totalIncome = monthlyTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = monthlyTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalBalance = transactions.reduce((sum, t) => 
      t.type === 'income' ? sum + t.amount : sum - t.amount, 0
    );

    const totalBudget = budgets.reduce((sum, b) => sum + b.limit, 0);
    const budgetRemaining = totalBudget - totalExpenses;

    const spendingByCategory = monthlyTransactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {} as Record<Category, number>);

    const budgetsWithSpending = budgets.map(b => ({
      ...b,
      spent: spendingByCategory[b.category] || 0,
      percentage: ((spendingByCategory[b.category] || 0) / b.limit) * 100,
    }));

    return {
      totalBalance,
      totalIncome,
      totalExpenses,
      budgetRemaining,
      totalBudget,
      spendingByCategory,
      budgetsWithSpending,
    };
  }, [transactions, budgets]);

  return {
    transactions,
    budgets,
    stats,
    addTransaction,
    deleteTransaction,
    updateBudget,
  };
}

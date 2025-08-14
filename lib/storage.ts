import { Expense, ExpenseCategory, CategoryTotal, MonthlyExpense, VendorTotal } from '@/types/expense';
import { format, startOfMonth, endOfMonth, parseISO } from 'date-fns';

const STORAGE_KEY = 'expense_tracker_data';

export const expenseStorage = {
  getExpenses: (): Expense[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveExpenses: (expenses: Expense[]): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  },

  addExpense: (expense: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>): Expense => {
    const expenses = expenseStorage.getExpenses();
    const newExpense: Expense = {
      ...expense,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    expenses.push(newExpense);
    expenseStorage.saveExpenses(expenses);
    return newExpense;
  },

  updateExpense: (id: string, updates: Partial<Omit<Expense, 'id' | 'createdAt'>>): Expense | null => {
    const expenses = expenseStorage.getExpenses();
    const index = expenses.findIndex(exp => exp.id === id);
    if (index === -1) return null;

    expenses[index] = {
      ...expenses[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    expenseStorage.saveExpenses(expenses);
    return expenses[index];
  },

  deleteExpense: (id: string): boolean => {
    const expenses = expenseStorage.getExpenses();
    const filtered = expenses.filter(exp => exp.id !== id);
    if (filtered.length === expenses.length) return false;
    expenseStorage.saveExpenses(filtered);
    return true;
  },

  getExpenseById: (id: string): Expense | null => {
    const expenses = expenseStorage.getExpenses();
    return expenses.find(exp => exp.id === id) || null;
  },

  clearAll: (): void => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(STORAGE_KEY);
  },
};

export const expenseAnalytics = {
  getTotalExpenses: (expenses: Expense[]): number => {
    return expenses.reduce((sum, exp) => sum + exp.amount, 0);
  },

  getCategoryTotals: (expenses: Expense[]): CategoryTotal[] => {
    const categoryMap = new Map<ExpenseCategory, { total: number; count: number }>();
    
    expenses.forEach(exp => {
      const current = categoryMap.get(exp.category) || { total: 0, count: 0 };
      categoryMap.set(exp.category, {
        total: current.total + exp.amount,
        count: current.count + 1,
      });
    });

    const total = expenseAnalytics.getTotalExpenses(expenses);
    const categoryTotals: CategoryTotal[] = [];

    categoryMap.forEach((value, category) => {
      categoryTotals.push({
        category,
        total: value.total,
        count: value.count,
        percentage: total > 0 ? (value.total / total) * 100 : 0,
      });
    });

    return categoryTotals.sort((a, b) => b.total - a.total);
  },

  getMonthlyExpenses: (expenses: Expense[]): MonthlyExpense[] => {
    const monthlyMap = new Map<string, { total: number; count: number }>();

    expenses.forEach(exp => {
      const month = format(parseISO(exp.date), 'MMM yyyy');
      const current = monthlyMap.get(month) || { total: 0, count: 0 };
      monthlyMap.set(month, {
        total: current.total + exp.amount,
        count: current.count + 1,
      });
    });

    const monthlyExpenses: MonthlyExpense[] = [];
    monthlyMap.forEach((value, month) => {
      monthlyExpenses.push({
        month,
        total: value.total,
        count: value.count,
      });
    });

    return monthlyExpenses.sort((a, b) => {
      const dateA = new Date(a.month);
      const dateB = new Date(b.month);
      return dateA.getTime() - dateB.getTime();
    });
  },

  getCurrentMonthTotal: (expenses: Expense[]): number => {
    const now = new Date();
    const monthStart = startOfMonth(now).toISOString();
    const monthEnd = endOfMonth(now).toISOString();

    return expenses
      .filter(exp => exp.date >= monthStart && exp.date <= monthEnd)
      .reduce((sum, exp) => sum + exp.amount, 0);
  },

  getTopCategory: (expenses: Expense[]): ExpenseCategory | null => {
    const categoryTotals = expenseAnalytics.getCategoryTotals(expenses);
    return categoryTotals.length > 0 ? categoryTotals[0].category : null;
  },

  parseVendorFromDescription: (description: string): string => {
    // Common vendor patterns
    const commonVendors = [
      'McDonald\'s', 'Starbucks', 'Walmart', 'Target', 'Amazon', 'Shell', 'Exxon', 'BP',
      'Uber', 'Lyft', 'Netflix', 'Spotify', 'Apple', 'Google', 'Microsoft', 'Costco',
      'Home Depot', 'Lowe\'s', 'Best Buy', 'CVS', 'Walgreens', 'Whole Foods', 'Kroger',
      'Safeway', 'Pizza Hut', 'Domino\'s', 'KFC', 'Subway', 'Chipotle', 'Panera',
      'Trader Joe\'s', 'Stop & Shop', 'Giant', 'Publix', 'H-E-B', 'Meijer'
    ];

    const desc = description.toLowerCase();
    
    // Check for exact vendor matches (case-insensitive)
    for (const vendor of commonVendors) {
      if (desc.includes(vendor.toLowerCase())) {
        return vendor;
      }
    }

    // Parse common patterns
    if (desc.includes('grocery') || desc.includes('groceries') || desc.includes('supermarket')) {
      return 'Grocery Store';
    }
    if (desc.includes('gas') || desc.includes('fuel') || desc.includes('petrol')) {
      return 'Gas Station';
    }
    if (desc.includes('coffee') && (desc.includes('shop') || desc.includes('cafe'))) {
      return 'Coffee Shop';
    }
    if (desc.includes('restaurant') || desc.includes('dining') || desc.includes('eatery')) {
      return 'Restaurant';
    }
    if (desc.includes('pharmacy') || desc.includes('drugstore')) {
      return 'Pharmacy';
    }
    if (desc.includes('movie') || desc.includes('cinema') || desc.includes('theater')) {
      return 'Movie Theater';
    }
    if (desc.includes('uber') || desc.includes('rideshare') || desc.includes('ride sharing')) {
      return 'Uber';
    }
    if (desc.includes('lyft')) {
      return 'Lyft';
    }
    if (desc.includes('delivery') && desc.includes('food')) {
      return 'Food Delivery';
    }
    if (desc.includes('online shopping') || desc.includes('e-commerce')) {
      return 'Online Shopping';
    }
    if (desc.includes('subscription') || desc.includes('monthly service')) {
      return 'Subscription Service';
    }

    // If no pattern matches, use the first few words or return a generic name
    const words = description.split(' ').slice(0, 2);
    return words.length > 0 ? words.join(' ') : 'Unknown Vendor';
  },

  getVendorTotals: (expenses: Expense[]): VendorTotal[] => {
    const vendorMap = new Map<string, { total: number; count: number }>();
    
    expenses.forEach(exp => {
      const vendor = expenseAnalytics.parseVendorFromDescription(exp.description);
      const current = vendorMap.get(vendor) || { total: 0, count: 0 };
      vendorMap.set(vendor, {
        total: current.total + exp.amount,
        count: current.count + 1,
      });
    });

    const total = expenseAnalytics.getTotalExpenses(expenses);
    const vendorTotals: VendorTotal[] = [];

    vendorMap.forEach((value, vendor) => {
      vendorTotals.push({
        vendor,
        total: value.total,
        count: value.count,
        percentage: total > 0 ? (value.total / total) * 100 : 0,
        averageAmount: value.count > 0 ? value.total / value.count : 0,
      });
    });

    return vendorTotals.sort((a, b) => b.total - a.total);
  },

  getTopVendor: (expenses: Expense[]): string | null => {
    const vendorTotals = expenseAnalytics.getVendorTotals(expenses);
    return vendorTotals.length > 0 ? vendorTotals[0].vendor : null;
  },
};
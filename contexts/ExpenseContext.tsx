'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Expense, ExpenseFilters } from '@/types/expense';
import { expenseStorage } from '@/lib/storage';

interface ExpenseContextType {
  expenses: Expense[];
  filteredExpenses: Expense[];
  filters: ExpenseFilters;
  isLoading: boolean;
  addExpense: (expense: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateExpense: (id: string, updates: Partial<Omit<Expense, 'id' | 'createdAt'>>) => void;
  deleteExpense: (id: string) => void;
  setFilters: (filters: ExpenseFilters) => void;
  clearFilters: () => void;
  refreshExpenses: () => void;
}

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

export function ExpenseProvider({ children }: { children: React.ReactNode }) {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [filteredExpenses, setFilteredExpenses] = useState<Expense[]>([]);
  const [filters, setFilters] = useState<ExpenseFilters>({});
  const [isLoading, setIsLoading] = useState(true);

  const loadExpenses = useCallback(() => {
    const data = expenseStorage.getExpenses();
    setExpenses(data);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadExpenses();
  }, [loadExpenses]);

  useEffect(() => {
    let filtered = [...expenses];

    if (filters.category) {
      filtered = filtered.filter(exp => exp.category === filters.category);
    }

    if (filters.startDate) {
      filtered = filtered.filter(exp => exp.date >= filters.startDate!);
    }

    if (filters.endDate) {
      filtered = filtered.filter(exp => exp.date <= filters.endDate!);
    }

    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      filtered = filtered.filter(exp => 
        exp.description.toLowerCase().includes(searchLower) ||
        exp.category.toLowerCase().includes(searchLower)
      );
    }

    filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    setFilteredExpenses(filtered);
  }, [expenses, filters]);

  const addExpense = useCallback((expense: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newExpense = expenseStorage.addExpense(expense);
    setExpenses(prev => [...prev, newExpense]);
  }, []);

  const updateExpense = useCallback((id: string, updates: Partial<Omit<Expense, 'id' | 'createdAt'>>) => {
    const updated = expenseStorage.updateExpense(id, updates);
    if (updated) {
      setExpenses(prev => prev.map(exp => exp.id === id ? updated : exp));
    }
  }, []);

  const deleteExpense = useCallback((id: string) => {
    const success = expenseStorage.deleteExpense(id);
    if (success) {
      setExpenses(prev => prev.filter(exp => exp.id !== id));
    }
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({});
  }, []);

  const refreshExpenses = useCallback(() => {
    loadExpenses();
  }, [loadExpenses]);

  return (
    <ExpenseContext.Provider 
      value={{
        expenses,
        filteredExpenses,
        filters,
        isLoading,
        addExpense,
        updateExpense,
        deleteExpense,
        setFilters,
        clearFilters,
        refreshExpenses,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpenses() {
  const context = useContext(ExpenseContext);
  if (context === undefined) {
    throw new Error('useExpenses must be used within an ExpenseProvider');
  }
  return context;
}
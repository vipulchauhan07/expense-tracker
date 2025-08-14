'use client';

import React, { useMemo } from 'react';
import { useExpenses } from '@/contexts/ExpenseContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { ExpenseCategory } from '@/types/expense';
import { format, startOfMonth, endOfMonth, subDays, isWithinInterval } from 'date-fns';

const CATEGORY_COLORS: Record<ExpenseCategory, string> = {
  Food: '#FF6B6B',
  Transportation: '#4ECDC4',
  Entertainment: '#45B7D1',
  Shopping: '#FFE66D',
  Bills: '#95E1D3',
  Other: '#A8E6CF',
};

const CATEGORY_ICONS: Record<ExpenseCategory, string> = {
  Food: '🍔',
  Transportation: '🚗',
  Entertainment: '🎬',
  Shopping: '🛒',
  Bills: '📄',
  Other: '📦',
};

interface CategoryData {
  name: ExpenseCategory;
  value: number;
  color: string;
}

export default function MonthlyInsights() {
  const { expenses } = useExpenses();

  const currentMonthData = useMemo(() => {
    const now = new Date();
    const monthStart = startOfMonth(now);
    const monthEnd = endOfMonth(now);

    const monthExpenses = expenses.filter(expense => {
      const expenseDate = new Date(expense.date);
      return isWithinInterval(expenseDate, { start: monthStart, end: monthEnd });
    });

    const categoryTotals = monthExpenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
      return acc;
    }, {} as Record<ExpenseCategory, number>);

    const data: CategoryData[] = Object.entries(categoryTotals)
      .map(([category, total]) => ({
        name: category as ExpenseCategory,
        value: total,
        color: CATEGORY_COLORS[category as ExpenseCategory],
      }))
      .sort((a, b) => b.value - a.value);

    const totalSpending = data.reduce((sum, item) => sum + item.value, 0);

    return { data, totalSpending, topCategories: data.slice(0, 3) };
  }, [expenses]);

  const budgetStreak = useMemo(() => {
    const dailyBudget = 100;
    let streak = 0;
    const today = new Date();
    
    for (let i = 0; i < 30; i++) {
      const checkDate = subDays(today, i);
      const dayExpenses = expenses.filter(expense => {
        const expenseDate = new Date(expense.date);
        return format(expenseDate, 'yyyy-MM-dd') === format(checkDate, 'yyyy-MM-dd');
      });
      
      const dayTotal = dayExpenses.reduce((sum, exp) => sum + exp.amount, 0);
      
      if (dayTotal <= dailyBudget) {
        streak++;
      } else {
        break;
      }
    }
    
    return streak;
  }, [expenses]);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload[0]) {
      return (
        <div className="bg-white p-2 shadow-lg rounded-lg border">
          <p className="font-semibold">{payload[0].name}</p>
          <p className="text-sm">${payload[0].value.toFixed(2)}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
      <h2 className="text-2xl font-bold mb-6 text-gray-800" style={{ fontFamily: 'cursive' }}>
        Monthly Insights
      </h2>

      <div className="flex flex-col items-center mb-8">
        <div className="relative">
          <ResponsiveContainer width={280} height={280}>
            <PieChart>
              <Pie
                data={currentMonthData.data}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={120}
                paddingAngle={2}
                dataKey="value"
              >
                {currentMonthData.data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} stroke="#2c3e50" strokeWidth={3} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="bg-white px-4 py-2 rounded-lg shadow-md border-2 border-gray-800">
              <span className="text-lg font-semibold">Spending</span>
            </div>
          </div>
        </div>
        <p className="text-sm text-gray-600 mt-2 italic">Donut chart!</p>
      </div>

      <div className="space-y-3 mb-8">
        {currentMonthData.topCategories.map((category, index) => (
          <div key={category.name} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div 
                className="w-6 h-2 rounded"
                style={{ backgroundColor: category.color }}
              />
              <span className="text-lg">
                {CATEGORY_ICONS[category.name]} {category.name}: ${category.value.toFixed(0)}
              </span>
            </div>
            {index === 0 && (
              <span className="text-sm text-gray-500 italic">Top 3!</span>
            )}
          </div>
        ))}
      </div>

      <div className="border-2 border-dashed border-gray-400 rounded-lg p-6 text-center bg-gray-50">
        <h3 className="text-xl font-bold mb-2">Budget Streak</h3>
        <div className="flex items-center justify-center gap-3">
          <span className="text-5xl font-bold text-green-600">{budgetStreak}</span>
          <div className="text-left">
            <span className="text-xl">days!</span>
            <div className="w-24 h-3 bg-gray-300 rounded-full mt-1 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full"
                style={{ 
                  width: `${Math.min((budgetStreak / 30) * 100, 100)}%`,
                  background: 'repeating-linear-gradient(45deg, #10b981, #10b981 10px, #059669 10px, #059669 20px)'
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
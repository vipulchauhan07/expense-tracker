'use client';

import React from 'react';
import { useExpenses } from '@/contexts/ExpenseContext';
import { expenseAnalytics } from '@/lib/storage';
import { formatCurrency } from '@/lib/utils';
import { CategoryTotal } from '@/types/expense';
import SketchBarChart from './SketchBarChart';
import { TrendingUp, DollarSign, Hash, Percent } from 'lucide-react';

const CATEGORY_COLORS = {
  Food: '#FF6B6B',
  Transportation: '#4ECDC4',
  Entertainment: '#45B7D1',
  Shopping: '#96CEB4',
  Bills: '#FFEAA7',
  Other: '#DDA0DD',
};

export default function TopCategories() {
  const { expenses } = useExpenses();
  
  const categoryTotals = expenseAnalytics.getCategoryTotals(expenses);
  const totalExpenses = expenseAnalytics.getTotalExpenses(expenses);

  // Prepare data for bar chart
  const chartData = categoryTotals.map(category => ({
    month: category.category, // Using 'month' key for SketchBarChart compatibility
    amount: category.total,
    count: category.count,
    percentage: category.percentage,
  }));

  const formatTooltipValue = (value: number, name: string) => {
    if (name === 'amount') {
      return [formatCurrency(value), 'Amount'];
    }
    return [value, name];
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium text-gray-900">{label}</p>
          <p className="text-sm text-gray-600">
            Amount: <span className="font-semibold text-gray-900">{formatCurrency(data.amount)}</span>
          </p>
          <p className="text-sm text-gray-600">
            Transactions: <span className="font-semibold text-gray-900">{data.count}</span>
          </p>
          <p className="text-sm text-gray-600">
            Percentage: <span className="font-semibold text-gray-900">{data.percentage.toFixed(1)}%</span>
          </p>
        </div>
      );
    }
    return null;
  };

  if (expenses.length === 0) {
    return (
      <div className="space-y-6">
        <div className="text-center py-12">
          <TrendingUp className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Expense Data</h3>
          <p className="text-gray-600">Add some expenses to see your top spending categories</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-sm border-2 border-gray-300 p-6" style={{ borderRadius: '15px 25px 30px 20px', transform: 'rotate(-0.3deg)' }}>
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Hash className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-sm text-gray-500">Categories</span>
          </div>
          <div className="space-y-1">
            <p className="text-2xl font-bold text-gray-900">{categoryTotals.length}</p>
            <p className="text-sm text-gray-600">Active categories</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border-2 border-gray-300 p-6" style={{ borderRadius: '25px 15px 20px 30px', transform: 'rotate(0.2deg)' }}>
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-green-100 rounded-lg" style={{ borderRadius: '8px 12px 10px 9px' }}>
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
            <span className="text-sm text-gray-500">Top Category</span>
          </div>
          <div className="space-y-1">
            <p className="text-xl font-bold text-gray-900">
              {categoryTotals.length > 0 ? categoryTotals[0].category : 'N/A'}
            </p>
            <p className="text-sm text-gray-600">
              {categoryTotals.length > 0 
                ? `${formatCurrency(categoryTotals[0].total)} (${categoryTotals[0].percentage.toFixed(1)}%)`
                : 'No data'
              }
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border-2 border-gray-300 p-6" style={{ borderRadius: '20px 30px 25px 15px', transform: 'rotate(-0.2deg)' }}>
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-purple-100 rounded-lg" style={{ borderRadius: '10px 8px 12px 11px' }}>
              <Percent className="w-6 h-6 text-purple-600" />
            </div>
            <span className="text-sm text-gray-500">Average per Category</span>
          </div>
          <div className="space-y-1">
            <p className="text-xl font-bold text-gray-900">
              {formatCurrency(categoryTotals.length > 0 ? totalExpenses / categoryTotals.length : 0)}
            </p>
            <p className="text-sm text-gray-600">Per category</p>
          </div>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="bg-white rounded-xl shadow-sm border-2 border-gray-300 p-6" style={{ borderRadius: '25px 15px 20px 30px', transform: 'rotate(0.2deg)' }}>
        <h3 className="text-lg font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Comic Sans MS, cursive' }}>Category Spending Overview</h3>
        <div className="h-64">
          <SketchBarChart data={chartData} />
        </div>
      </div>

      {/* Detailed Category List */}
      <div className="bg-white rounded-xl shadow-sm border-2 border-gray-300 p-6" style={{ borderRadius: '30px 20px 15px 25px', transform: 'rotate(0.1deg)' }}>
        <h3 className="text-lg font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Comic Sans MS, cursive' }}>Detailed Category Breakdown</h3>
        <div className="space-y-4">
          {categoryTotals.map((category, index) => (
            <div 
              key={category.category} 
              className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-4 mb-2 sm:mb-0">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-200 text-gray-700 font-semibold text-sm">
                    {index + 1}
                  </div>
                  <div 
                    className="w-4 h-4 rounded"
                    style={{ backgroundColor: CATEGORY_COLORS[category.category as keyof typeof CATEGORY_COLORS] }}
                  />
                  <div>
                    <h4 className="font-medium text-gray-900">{category.category}</h4>
                    <p className="text-sm text-gray-600">{category.count} transactions</p>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                <div className="text-right">
                  <p className="text-lg font-semibold text-gray-900">{formatCurrency(category.total)}</p>
                  <p className="text-sm text-gray-600">{category.percentage.toFixed(1)}% of total</p>
                </div>
                
                <div className="w-full sm:w-32">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all duration-300 ease-out"
                      style={{
                        width: `${category.percentage}%`,
                        backgroundColor: CATEGORY_COLORS[category.category as keyof typeof CATEGORY_COLORS],
                      }}
                    />
                  </div>
                </div>
                
                <div className="text-right sm:w-20">
                  <p className="text-sm font-medium text-gray-700">
                    {formatCurrency(category.total / category.count)}
                  </p>
                  <p className="text-xs text-gray-500">avg/transaction</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border-2 border-gray-300 p-6" style={{ borderRadius: '15px 25px 30px 20px', transform: 'rotate(-0.15deg)' }}>
          <h3 className="text-lg font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Comic Sans MS, cursive' }}>Category Distribution</h3>
          <div className="space-y-3">
            {categoryTotals.map((category) => (
              <div key={category.category} className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded"
                    style={{ backgroundColor: CATEGORY_COLORS[category.category as keyof typeof CATEGORY_COLORS] }}
                  />
                  <span className="text-sm font-medium text-gray-700">{category.category}</span>
                </div>
                <span className="text-sm text-gray-600">{category.percentage.toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border-2 border-gray-300 p-6" style={{ borderRadius: '25px 15px 20px 30px', transform: 'rotate(0.15deg)' }}>
          <h3 className="text-lg font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Comic Sans MS, cursive' }}>Transaction Volume</h3>
          <div className="space-y-3">
            {categoryTotals.map((category) => (
              <div key={category.category} className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded"
                    style={{ backgroundColor: CATEGORY_COLORS[category.category as keyof typeof CATEGORY_COLORS] }}
                  />
                  <span className="text-sm font-medium text-gray-700">{category.category}</span>
                </div>
                <span className="text-sm text-gray-600">
                  {category.count} transaction{category.count !== 1 ? 's' : ''}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
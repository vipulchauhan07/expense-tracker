'use client';

import React from 'react';
import { useExpenses } from '@/contexts/ExpenseContext';
import { expenseAnalytics } from '@/lib/storage';
import { formatCurrency } from '@/lib/utils';
import { exportToCSV } from '@/lib/export';
import { TrendingUp, DollarSign, Calendar, Tag, ArrowUp, ArrowDown, Download } from 'lucide-react';
import SketchBarChart from './SketchBarChart';
import SketchDonutChart from './SketchDonutChart';

const COLORS = {
  Food: '#FF6B6B',
  Transportation: '#4ECDC4',
  Entertainment: '#45B7D1',
  Shopping: '#96CEB4',
  Bills: '#FFEAA7',
  Other: '#DDA0DD',
};

export default function Dashboard() {
  const { expenses } = useExpenses();

  const totalExpenses = expenseAnalytics.getTotalExpenses(expenses);
  const currentMonthTotal = expenseAnalytics.getCurrentMonthTotal(expenses);
  const categoryTotals = expenseAnalytics.getCategoryTotals(expenses);
  const monthlyExpenses = expenseAnalytics.getMonthlyExpenses(expenses);
  const topCategory = expenseAnalytics.getTopCategory(expenses);

  const averageExpense = expenses.length > 0 ? totalExpenses / expenses.length : 0;

  const handleExportCSV = () => {
    exportToCSV(expenses);
  };

  const donutChartData = categoryTotals.map(cat => ({
    category: cat.category,
    total: cat.total,
    percentage: cat.percentage,
  }));

  const barChartData = monthlyExpenses.slice(-6).map(month => ({
    month: month.month,
    amount: month.total,
  }));

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button
          onClick={handleExportCSV}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Download className="w-4 h-4" />
          Export Data
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border-2 border-gray-300 p-6" style={{ borderRadius: '15px 25px 30px 20px', transform: 'rotate(-0.5deg)' }}>
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-blue-100 rounded-lg" style={{ borderRadius: '9px 11px 12px 10px' }}>
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-sm text-gray-500" style={{ fontFamily: 'Comic Sans MS, cursive' }}>Total</span>
          </div>
          <div className="space-y-1">
            <p className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Comic Sans MS, cursive' }}>{formatCurrency(totalExpenses)}</p>
            <p className="text-sm text-gray-600">{expenses.length} expenses</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border-2 border-gray-300 p-6" style={{ borderRadius: '25px 15px 20px 30px', transform: 'rotate(0.3deg)' }}>
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-green-100 rounded-lg" style={{ borderRadius: '8px 12px 10px 9px' }}>
              <Calendar className="w-6 h-6 text-green-600" />
            </div>
            <span className="text-sm text-gray-500" style={{ fontFamily: 'Comic Sans MS, cursive' }}>This Month</span>
          </div>
          <div className="space-y-1">
            <p className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Comic Sans MS, cursive' }}>{formatCurrency(currentMonthTotal)}</p>
            <div className="flex items-center gap-1">
              {currentMonthTotal > averageExpense ? (
                <ArrowUp className="w-4 h-4 text-red-500" />
              ) : (
                <ArrowDown className="w-4 h-4 text-green-500" />
              )}
              <p className="text-sm text-gray-600">
                {currentMonthTotal > averageExpense ? 'Above' : 'Below'} average
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border-2 border-gray-300 p-6" style={{ borderRadius: '20px 30px 25px 15px', transform: 'rotate(-0.3deg)' }}>
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-purple-100 rounded-lg" style={{ borderRadius: '10px 8px 12px 11px' }}>
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <span className="text-sm text-gray-500" style={{ fontFamily: 'Comic Sans MS, cursive' }}>Average</span>
          </div>
          <div className="space-y-1">
            <p className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Comic Sans MS, cursive' }}>{formatCurrency(averageExpense)}</p>
            <p className="text-sm text-gray-600">Per expense</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border-2 border-gray-300 p-6" style={{ borderRadius: '30px 20px 15px 25px', transform: 'rotate(0.4deg)' }}>
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-orange-100 rounded-lg" style={{ borderRadius: '11px 10px 9px 12px' }}>
              <Tag className="w-6 h-6 text-orange-600" />
            </div>
            <span className="text-sm text-gray-500" style={{ fontFamily: 'Comic Sans MS, cursive' }}>Top Category</span>
          </div>
          <div className="space-y-1">
            <p className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Comic Sans MS, cursive' }}>{topCategory || 'N/A'}</p>
            <p className="text-sm text-gray-600">
              {topCategory && categoryTotals[0] ? 
                `${categoryTotals[0].percentage.toFixed(1)}% of total` : 
                'No data'}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border-2 border-gray-300 p-6" style={{ borderRadius: '20px 30px 25px 15px', transform: 'rotate(-0.2deg)' }}>
          <h3 className="text-lg font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Comic Sans MS, cursive' }}>Spending by Category</h3>
          <div className="h-64">
            <SketchDonutChart data={donutChartData} />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border-2 border-gray-300 p-6" style={{ borderRadius: '25px 15px 20px 30px', transform: 'rotate(0.2deg)' }}>
          <h3 className="text-lg font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Comic Sans MS, cursive' }}>Monthly Trend</h3>
          {barChartData.length > 0 ? (
            <div className="h-64">
              <SketchBarChart data={barChartData} />
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center text-gray-500">
              No data available
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border-2 border-gray-300 p-6" style={{ borderRadius: '15px 25px 30px 20px', transform: 'rotate(-0.1deg)' }}>
        <h3 className="text-lg font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Comic Sans MS, cursive' }}>Category Breakdown</h3>
        <div className="space-y-3">
          {categoryTotals.map((category) => (
            <div key={category.category} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div 
                  className="w-4 h-4 border-2 border-gray-800"
                  style={{ 
                    backgroundColor: COLORS[category.category as keyof typeof COLORS],
                    borderRadius: '3px 5px 4px 3px'
                  }}
                />
                <span className="text-sm font-medium text-gray-700" style={{ fontFamily: 'Comic Sans MS, cursive' }}>{category.category}</span>
                <span className="text-sm text-gray-500">({category.count} expenses)</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-32 bg-gray-200 h-3 border border-gray-400" style={{ borderRadius: '3px 5px 4px 3px' }}>
                  <div
                    className="h-2.5"
                    style={{
                      width: `${category.percentage}%`,
                      backgroundColor: COLORS[category.category as keyof typeof COLORS],
                      borderRadius: '2px 4px 3px 2px'
                    }}
                  />
                </div>
                <span className="text-sm font-semibold text-gray-900 w-24 text-right">
                  {formatCurrency(category.total)}
                </span>
              </div>
            </div>
          ))}
          {categoryTotals.length === 0 && (
            <p className="text-center text-gray-500 py-4">No expenses to display</p>
          )}
        </div>
      </div>
    </div>
  );
}
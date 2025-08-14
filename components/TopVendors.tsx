'use client';

import React from 'react';
import { useExpenses } from '@/contexts/ExpenseContext';
import { expenseAnalytics } from '@/lib/storage';
import { formatCurrency } from '@/lib/utils';
import { VendorTotal } from '@/types/expense';
import SketchBarChart from './SketchBarChart';
import { Store, DollarSign, Hash, CreditCard, TrendingUp } from 'lucide-react';

const VENDOR_COLORS = [
  '#FF6B6B', // Coral
  '#4ECDC4', // Turquoise
  '#45B7D1', // Sky Blue
  '#96CEB4', // Mint
  '#FFEAA7', // Pastel Yellow
  '#DDA0DD', // Plum
  '#FFB6C1', // Light Pink
  '#98D8C8', // Mint Green
  '#FFA07A', // Light Salmon
  '#87CEEB', // Sky Blue
];

export default function TopVendors() {
  const { expenses } = useExpenses();
  
  const vendorTotals = expenseAnalytics.getVendorTotals(expenses);
  const totalExpenses = expenseAnalytics.getTotalExpenses(expenses);

  // Prepare data for bar chart (limit to top 6 for better visualization)
  const chartData = vendorTotals.slice(0, 6).map((vendor, index) => ({
    month: vendor.vendor.length > 12 ? vendor.vendor.substring(0, 12) + '...' : vendor.vendor, // Using 'month' key for SketchBarChart compatibility
    fullName: vendor.vendor,
    amount: vendor.total,
    count: vendor.count,
    percentage: vendor.percentage,
    averageAmount: vendor.averageAmount,
    color: VENDOR_COLORS[index % VENDOR_COLORS.length],
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium text-gray-900">{data.fullName}</p>
          <p className="text-sm text-gray-600">
            Total: <span className="font-semibold text-gray-900">{formatCurrency(data.amount)}</span>
          </p>
          <p className="text-sm text-gray-600">
            Transactions: <span className="font-semibold text-gray-900">{data.count}</span>
          </p>
          <p className="text-sm text-gray-600">
            Average: <span className="font-semibold text-gray-900">{formatCurrency(data.averageAmount)}</span>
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
          <Store className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Expense Data</h3>
          <p className="text-gray-600">Add some expenses to see your top spending vendors</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border-2 border-gray-300 p-6" style={{ borderRadius: '20px 30px 25px 15px', transform: 'rotate(-0.4deg)' }}>
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Store className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-sm text-gray-500">Total Vendors</span>
          </div>
          <div className="space-y-1">
            <p className="text-2xl font-bold text-gray-900">{vendorTotals.length}</p>
            <p className="text-sm text-gray-600">Unique vendors</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border-2 border-gray-300 p-6" style={{ borderRadius: '30px 20px 15px 25px', transform: 'rotate(0.3deg)' }}>
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-green-100 rounded-lg" style={{ borderRadius: '11px 10px 9px 12px' }}>
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <span className="text-sm text-gray-500">Top Vendor</span>
          </div>
          <div className="space-y-1">
            <p className="text-lg font-bold text-gray-900 truncate">
              {vendorTotals.length > 0 ? vendorTotals[0].vendor : 'N/A'}
            </p>
            <p className="text-sm text-gray-600">
              {vendorTotals.length > 0 
                ? `${formatCurrency(vendorTotals[0].total)} (${vendorTotals[0].percentage.toFixed(1)}%)`
                : 'No data'
              }
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border-2 border-gray-300 p-6" style={{ borderRadius: '15px 25px 30px 20px', transform: 'rotate(-0.3deg)' }}>
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-purple-100 rounded-lg" style={{ borderRadius: '10px 8px 12px 11px' }}>
              <DollarSign className="w-6 h-6 text-purple-600" />
            </div>
            <span className="text-sm text-gray-500">Average per Vendor</span>
          </div>
          <div className="space-y-1">
            <p className="text-xl font-bold text-gray-900">
              {formatCurrency(vendorTotals.length > 0 ? totalExpenses / vendorTotals.length : 0)}
            </p>
            <p className="text-sm text-gray-600">Per vendor</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border-2 border-gray-300 p-6" style={{ borderRadius: '25px 15px 20px 30px', transform: 'rotate(0.2deg)' }}>
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-orange-100 rounded-lg" style={{ borderRadius: '8px 12px 10px 9px' }}>
              <CreditCard className="w-6 h-6 text-orange-600" />
            </div>
            <span className="text-sm text-gray-500">Most Frequent</span>
          </div>
          <div className="space-y-1">
            <p className="text-lg font-bold text-gray-900 truncate">
              {vendorTotals.length > 0 
                ? vendorTotals.reduce((prev, current) => (prev.count > current.count) ? prev : current).vendor
                : 'N/A'
              }
            </p>
            <p className="text-sm text-gray-600">
              {vendorTotals.length > 0 
                ? `${vendorTotals.reduce((prev, current) => (prev.count > current.count) ? prev : current).count} transactions`
                : 'No data'
              }
            </p>
          </div>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="bg-white rounded-xl shadow-sm border-2 border-gray-300 p-6" style={{ borderRadius: '25px 15px 20px 30px', transform: 'rotate(0.2deg)' }}>
        <h3 className="text-lg font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Comic Sans MS, cursive' }}>Top Vendors by Spending</h3>
        <div className="h-64">
          <SketchBarChart data={chartData} />
        </div>
      </div>

      {/* Detailed Vendor List */}
      <div className="bg-white rounded-xl shadow-sm border-2 border-gray-300 p-6" style={{ borderRadius: '30px 20px 15px 25px', transform: 'rotate(-0.1deg)' }}>
        <h3 className="text-lg font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Comic Sans MS, cursive' }}>Detailed Vendor Breakdown</h3>
        <div className="space-y-4">
          {vendorTotals.slice(0, 20).map((vendor, index) => (
            <div 
              key={vendor.vendor} 
              className="flex flex-col lg:flex-row lg:items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-4 mb-2 lg:mb-0">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-200 text-gray-700 font-semibold text-sm">
                    {index + 1}
                  </div>
                  <div 
                    className="w-4 h-4 rounded"
                    style={{ backgroundColor: VENDOR_COLORS[index % VENDOR_COLORS.length] }}
                  />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-medium text-gray-900 truncate">{vendor.vendor}</h4>
                    <p className="text-sm text-gray-600">{vendor.count} transactions</p>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 lg:flex lg:items-center gap-2 lg:gap-6">
                <div className="text-left lg:text-right">
                  <p className="text-lg font-semibold text-gray-900">{formatCurrency(vendor.total)}</p>
                  <p className="text-sm text-gray-600">{vendor.percentage.toFixed(1)}% of total</p>
                </div>
                
                <div className="text-left lg:text-right lg:w-24">
                  <p className="text-sm font-medium text-gray-700">
                    {formatCurrency(vendor.averageAmount)}
                  </p>
                  <p className="text-xs text-gray-500">avg/transaction</p>
                </div>
                
                <div className="col-span-2 lg:col-span-1 lg:w-32">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all duration-300 ease-out"
                      style={{
                        width: `${Math.min(vendor.percentage, 100)}%`,
                        backgroundColor: VENDOR_COLORS[index % VENDOR_COLORS.length],
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {vendorTotals.length > 20 && (
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-500">
              Showing top 20 vendors out of {vendorTotals.length} total
            </p>
          </div>
        )}
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Vendor Distribution</h3>
          <div className="space-y-3 max-h-60 overflow-y-auto">
            {vendorTotals.slice(0, 10).map((vendor, index) => (
              <div key={vendor.vendor} className="flex justify-between items-center">
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <div 
                    className="w-3 h-3 rounded flex-shrink-0"
                    style={{ backgroundColor: VENDOR_COLORS[index % VENDOR_COLORS.length] }}
                  />
                  <span className="text-sm font-medium text-gray-700 truncate">{vendor.vendor}</span>
                </div>
                <span className="text-sm text-gray-600 ml-2">{vendor.percentage.toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Transaction Frequency</h3>
          <div className="space-y-3 max-h-60 overflow-y-auto">
            {vendorTotals
              .sort((a, b) => b.count - a.count)
              .slice(0, 10)
              .map((vendor, index) => (
                <div key={vendor.vendor} className="flex justify-between items-center">
                  <div className="flex items-center gap-2 min-w-0 flex-1">
                    <div 
                      className="w-3 h-3 rounded flex-shrink-0"
                      style={{ backgroundColor: VENDOR_COLORS[index % VENDOR_COLORS.length] }}
                    />
                    <span className="text-sm font-medium text-gray-700 truncate">{vendor.vendor}</span>
                  </div>
                  <span className="text-sm text-gray-600 ml-2">
                    {vendor.count} transaction{vendor.count !== 1 ? 's' : ''}
                  </span>
                </div>
              ))
            }
          </div>
        </div>
      </div>
    </div>
  );
}
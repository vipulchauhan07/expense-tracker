'use client';

import { useState } from 'react';
import Dashboard from '@/components/Dashboard';
import ExpenseForm from '@/components/ExpenseForm';
import ExpenseList from '@/components/ExpenseList';
import ExpenseFilters from '@/components/ExpenseFilters';
import ExportButton from '@/components/ExportButton';
import TopCategories from '@/components/TopCategories';
import TopVendors from '@/components/TopVendors';
import MonthlyInsights from '@/components/MonthlyInsights';
import { LayoutDashboard, List, Plus, Database, TrendingUp, Store, PieChart } from 'lucide-react';
import { loadSampleData } from '@/lib/sample-data';
import { useExpenses } from '@/contexts/ExpenseContext';

type TabType = 'dashboard' | 'expenses' | 'add' | 'categories' | 'vendors' | 'insights';

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const { expenses } = useExpenses();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'Comic Sans MS, cursive' }}>Welcome to Expense Tracker</h2>
            <p className="text-gray-600 mt-1">Manage your expenses and track your spending habits</p>
          </div>
          <div className="flex gap-2">
            {expenses.length === 0 && (
              <button
                onClick={loadSampleData}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-colors border-2 border-gray-800" style={{ borderRadius: '10px 12px 11px 10px', fontFamily: 'Comic Sans MS, cursive' }}
              >
                <Database className="w-4 h-4" />
                Load Sample Data
              </button>
            )}
            <ExportButton />
          </div>
        </div>
      </div>

      <div className="mb-6">
        <div className="border-b-2 border-gray-300" style={{ borderBottom: '2px solid #d1d5db' }}>
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                activeTab === 'dashboard'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('expenses')}
              className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                activeTab === 'expenses'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <List className="w-4 h-4" />
              Expenses
            </button>
            <button
              onClick={() => setActiveTab('add')}
              className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                activeTab === 'add'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Plus className="w-4 h-4" />
              Add Expense
            </button>
            <button
              onClick={() => setActiveTab('categories')}
              className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                activeTab === 'categories'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              Top Categories
            </button>
            <button
              onClick={() => setActiveTab('vendors')}
              className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                activeTab === 'vendors'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Store className="w-4 h-4" />
              Top Vendors
            </button>
            <button
              onClick={() => setActiveTab('insights')}
              className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                activeTab === 'insights'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <PieChart className="w-4 h-4" />
              Insights
            </button>
          </nav>
        </div>
      </div>

      <div className="space-y-6">
        {activeTab === 'dashboard' && <Dashboard />}
        
        {activeTab === 'expenses' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-1">
              <ExpenseFilters />
            </div>
            <div className="lg:col-span-3">
              <ExpenseList />
            </div>
          </div>
        )}
        
        {activeTab === 'add' && (
          <ExpenseForm onSuccess={() => setActiveTab('expenses')} />
        )}
        
        {activeTab === 'categories' && <TopCategories />}
        
        {activeTab === 'vendors' && <TopVendors />}
        
        {activeTab === 'insights' && <MonthlyInsights />}
      </div>
    </div>
  );
}
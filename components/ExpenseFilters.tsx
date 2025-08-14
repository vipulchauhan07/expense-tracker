'use client';

import React, { useState } from 'react';
import { ExpenseCategory, ExpenseFilters } from '@/types/expense';
import { useExpenses } from '@/contexts/ExpenseContext';
import { Search, Calendar, Filter, X } from 'lucide-react';
import { format } from 'date-fns';

const categories: ExpenseCategory[] = [
  'Food',
  'Transportation',
  'Entertainment',
  'Shopping',
  'Bills',
  'Other',
];

export default function ExpenseFilterComponent() {
  const { filters, setFilters, clearFilters } = useExpenses();
  const [localFilters, setLocalFilters] = useState<ExpenseFilters>(filters);

  const handleFilterChange = (key: keyof ExpenseFilters, value: any) => {
    const newFilters = { ...localFilters, [key]: value || undefined };
    setLocalFilters(newFilters);
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setLocalFilters({});
    clearFilters();
  };

  const hasActiveFilters = Object.values(filters).some(value => value);

  return (
    <div className="bg-white rounded-xl shadow-sm border-2 border-gray-300 p-6" style={{ borderRadius: '25px 15px 20px 30px', transform: 'rotate(0.2deg)' }}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Comic Sans MS, cursive' }}>Filters</h3>
        </div>
        {hasActiveFilters && (
          <button
            onClick={handleClearFilters}
            className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-1"
          >
            <X className="w-4 h-4" />
            Clear all
          </button>
        )}
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
            <Search className="w-4 h-4 inline mr-1" />
            Search
          </label>
          <input
            type="text"
            placeholder="Search expenses..."
            value={localFilters.searchTerm || ''}
            onChange={(e) => handleFilterChange('searchTerm', e.target.value)}
            className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" style={{ borderRadius: '8px 10px 9px 8px' }}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
            Category
          </label>
          <select
            value={localFilters.category || ''}
            onChange={(e) => handleFilterChange('category', e.target.value)}
            className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" style={{ borderRadius: '8px 10px 9px 8px' }}
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
              <Calendar className="w-4 h-4 inline mr-1" />
              Start Date
            </label>
            <input
              type="date"
              value={localFilters.startDate ? localFilters.startDate.split('T')[0] : ''}
              onChange={(e) => handleFilterChange('startDate', e.target.value ? new Date(e.target.value).toISOString() : '')}
              max={format(new Date(), 'yyyy-MM-dd')}
              className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" style={{ borderRadius: '8px 10px 9px 8px' }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
              <Calendar className="w-4 h-4 inline mr-1" />
              End Date
            </label>
            <input
              type="date"
              value={localFilters.endDate ? localFilters.endDate.split('T')[0] : ''}
              onChange={(e) => handleFilterChange('endDate', e.target.value ? new Date(e.target.value).toISOString() : '')}
              max={format(new Date(), 'yyyy-MM-dd')}
              className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" style={{ borderRadius: '8px 10px 9px 8px' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
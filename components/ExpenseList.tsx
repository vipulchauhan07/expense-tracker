'use client';

import React, { useState } from 'react';
import { Expense } from '@/types/expense';
import { useExpenses } from '@/contexts/ExpenseContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Edit2, Trash2, Calendar, Tag, DollarSign } from 'lucide-react';
import ExpenseForm from './ExpenseForm';

export default function ExpenseList() {
  const { filteredExpenses, deleteExpense } = useExpenses();
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      setDeletingId(id);
      deleteExpense(id);
      setDeletingId(null);
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      Food: 'bg-orange-100 text-orange-800 border-2 border-orange-300',
      Transportation: 'bg-blue-100 text-blue-800 border-2 border-blue-300',
      Entertainment: 'bg-purple-100 text-purple-800 border-2 border-purple-300',
      Shopping: 'bg-pink-100 text-pink-800 border-2 border-pink-300',
      Bills: 'bg-red-100 text-red-800 border-2 border-red-300',
      Other: 'bg-gray-100 text-gray-800 border-2 border-gray-300',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  if (editingExpense) {
    return (
      <ExpenseForm
        editingExpense={editingExpense}
        onClose={() => setEditingExpense(null)}
        onSuccess={() => setEditingExpense(null)}
      />
    );
  }

  if (filteredExpenses.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border-2 border-gray-300 p-12 text-center" style={{ borderRadius: '15px 25px 30px 20px', transform: 'rotate(-0.2deg)' }}>
        <div className="max-w-sm mx-auto">
          <DollarSign className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2" style={{ fontFamily: 'Comic Sans MS, cursive' }}>No expenses found</h3>
          <p className="text-gray-500">
            Start by adding your first expense or adjust your filters.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border-2 border-gray-300 overflow-hidden" style={{ borderRadius: '20px 30px 25px 15px', transform: 'rotate(-0.1deg)' }}>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b-2 border-gray-300">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                Description
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                Category
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                Amount
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y-2 divide-gray-200">
            {filteredExpenses.map((expense) => (
              <tr key={expense.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center text-sm text-gray-900">
                    <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                    {formatDate(expense.date)}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900 max-w-xs truncate">
                    {expense.description}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-0.5 text-xs font-medium ${getCategoryColor(expense.category)}`} style={{ borderRadius: '8px 12px 10px 9px', fontFamily: 'Comic Sans MS, cursive' }}>
                    <Tag className="w-3 h-3 mr-1" />
                    {expense.category}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {formatCurrency(expense.amount)}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => setEditingExpense(expense)}
                      className="p-1.5 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Edit expense"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(expense.id)}
                      disabled={deletingId === expense.id}
                      className="p-1.5 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                      title="Delete expense"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
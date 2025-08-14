'use client';

import React, { useState } from 'react';
import { exportToCSV, exportToJSON, exportToExcel, exportToPDF, downloadFile } from '@/lib/export';
import { Expense } from '@/types/expense';
import { CheckCircle, XCircle, Download } from 'lucide-react';

export default function TestExportsPage() {
  const [results, setResults] = useState<Record<string, boolean | null>>({
    csv: null,
    json: null,
    excel: null,
    pdf: null
  });

  const testExpenses: Expense[] = [
    {
      id: '1',
      date: '2024-01-15',
      amount: 45.99,
      category: 'Food',
      description: 'Lunch at Restaurant',
      createdAt: '2024-01-15T12:00:00Z',
      updatedAt: '2024-01-15T12:00:00Z'
    },
    {
      id: '2',
      date: '2024-01-16',
      amount: 120.50,
      category: 'Shopping',
      description: 'Groceries at Walmart',
      createdAt: '2024-01-16T14:30:00Z',
      updatedAt: '2024-01-16T14:30:00Z'
    },
    {
      id: '3',
      date: '2024-01-17',
      amount: 35.00,
      category: 'Transportation',
      description: 'Gas Station',
      createdAt: '2024-01-17T09:15:00Z',
      updatedAt: '2024-01-17T09:15:00Z'
    }
  ];

  const testCSV = () => {
    try {
      const csv = exportToCSV(testExpenses);
      console.log('CSV Export Result:', csv);
      downloadFile(csv, 'test-expenses.csv', 'text/csv;charset=utf-8;');
      setResults(prev => ({ ...prev, csv: true }));
    } catch (error) {
      console.error('CSV Export Error:', error);
      setResults(prev => ({ ...prev, csv: false }));
    }
  };

  const testJSON = () => {
    try {
      const json = exportToJSON(testExpenses);
      console.log('JSON Export Result:', json);
      downloadFile(json, 'test-expenses.json', 'application/json;charset=utf-8;');
      setResults(prev => ({ ...prev, json: true }));
    } catch (error) {
      console.error('JSON Export Error:', error);
      setResults(prev => ({ ...prev, json: false }));
    }
  };

  const testExcel = () => {
    try {
      const excel = exportToExcel(testExpenses);
      console.log('Excel Export Result:', excel);
      downloadFile(excel, 'test-expenses.xlsx');
      setResults(prev => ({ ...prev, excel: true }));
    } catch (error) {
      console.error('Excel Export Error:', error);
      setResults(prev => ({ ...prev, excel: false }));
    }
  };

  const testPDF = () => {
    try {
      const pdf = exportToPDF(testExpenses);
      console.log('PDF Export Result:', pdf);
      downloadFile(pdf, 'test-expenses.pdf');
      setResults(prev => ({ ...prev, pdf: true }));
    } catch (error) {
      console.error('PDF Export Error:', error);
      setResults(prev => ({ ...prev, pdf: false }));
    }
  };

  const testAll = () => {
    testCSV();
    setTimeout(() => testJSON(), 500);
    setTimeout(() => testExcel(), 1000);
    setTimeout(() => testPDF(), 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Export Functionality Test Page</h1>
        
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Test Data</h2>
          <p className="text-gray-600 mb-2">Using {testExpenses.length} test expenses for export</p>
          <div className="bg-gray-100 rounded p-3 text-sm">
            <pre>{JSON.stringify(testExpenses, null, 2)}</pre>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Export Tests</h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded">
              <div className="flex items-center gap-3">
                <span className="font-medium">CSV Export</span>
                {results.csv !== null && (
                  results.csv ? 
                    <CheckCircle className="w-5 h-5 text-green-500" /> : 
                    <XCircle className="w-5 h-5 text-red-500" />
                )}
              </div>
              <button
                onClick={testCSV}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Test CSV
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded">
              <div className="flex items-center gap-3">
                <span className="font-medium">JSON Export</span>
                {results.json !== null && (
                  results.json ? 
                    <CheckCircle className="w-5 h-5 text-green-500" /> : 
                    <XCircle className="w-5 h-5 text-red-500" />
                )}
              </div>
              <button
                onClick={testJSON}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Test JSON
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded">
              <div className="flex items-center gap-3">
                <span className="font-medium">Excel Export</span>
                {results.excel !== null && (
                  results.excel ? 
                    <CheckCircle className="w-5 h-5 text-green-500" /> : 
                    <XCircle className="w-5 h-5 text-red-500" />
                )}
              </div>
              <button
                onClick={testExcel}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Test Excel
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded">
              <div className="flex items-center gap-3">
                <span className="font-medium">PDF Export</span>
                {results.pdf !== null && (
                  results.pdf ? 
                    <CheckCircle className="w-5 h-5 text-green-500" /> : 
                    <XCircle className="w-5 h-5 text-red-500" />
                )}
              </div>
              <button
                onClick={testPDF}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Test PDF
              </button>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t">
            <button
              onClick={testAll}
              className="w-full px-4 py-3 bg-green-500 text-white rounded hover:bg-green-600 font-medium"
            >
              Test All Export Formats
            </button>
          </div>

          <div className="mt-4 text-sm text-gray-600">
            <p>Click each button to test the export. Files will be downloaded to your browser&apos;s default download location.</p>
            <p className="mt-2">Check the browser console for detailed output.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
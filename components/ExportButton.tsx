'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useExpenses } from '@/contexts/ExpenseContext';
import { exportExpenses, ExportFormat } from '@/lib/export';
import { Download, ChevronDown, FileText, FileJson, FileSpreadsheet, File } from 'lucide-react';

interface FormatOption {
  value: ExportFormat;
  label: string;
  icon: React.ReactNode;
  description: string;
}

const formatOptions: FormatOption[] = [
  {
    value: 'csv',
    label: 'CSV',
    icon: <FileText className="w-4 h-4" />,
    description: 'Comma-separated values, opens in Excel'
  },
  {
    value: 'json',
    label: 'JSON',
    icon: <FileJson className="w-4 h-4" />,
    description: 'JavaScript Object Notation, for developers'
  },
  {
    value: 'excel',
    label: 'Excel',
    icon: <FileSpreadsheet className="w-4 h-4" />,
    description: 'Microsoft Excel workbook (.xlsx)'
  },
  {
    value: 'pdf',
    label: 'PDF',
    icon: <File className="w-4 h-4" />,
    description: 'Portable Document Format with summary'
  }
];

export default function ExportButton() {
  const { filteredExpenses } = useExpenses();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState<ExportFormat>('csv');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleExport = (format: ExportFormat) => {
    if (filteredExpenses.length === 0) {
      alert('No expenses to export');
      return;
    }

    exportExpenses(filteredExpenses, format);
    setSelectedFormat(format);
    setIsOpen(false);
  };

  const handleQuickExport = () => {
    if (filteredExpenses.length === 0) {
      alert('No expenses to export');
      return;
    }

    exportExpenses(filteredExpenses, selectedFormat);
  };

  const selectedOption = formatOptions.find(opt => opt.value === selectedFormat);

  return (
    <div className="relative" ref={dropdownRef}>
      <div className="flex">
        <button
          onClick={handleQuickExport}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-l-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors border-2 border-gray-800" style={{ borderRadius: '10px 0 0 11px', fontFamily: 'Comic Sans MS, cursive' }}
          title={`Export as ${selectedOption?.label}`}
        >
          <Download className="w-4 h-4" />
          <span>Export {selectedOption?.label}</span>
        </button>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="px-2 py-2 bg-green-600 text-white rounded-r-lg border-l-2 border-green-700 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors border-2 border-gray-800" style={{ borderRadius: '0 11px 10px 0' }}
          aria-label="Select export format"
        >
          <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-lg border-2 border-gray-300 z-50" style={{ borderRadius: '15px 20px 25px 18px', transform: 'rotate(-0.3deg)' }}>
          <div className="p-2">
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 py-2" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
              Export Format
            </div>
            {formatOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => handleExport(option.value)}
                className={`w-full text-left px-3 py-2 rounded-md hover:bg-gray-100 transition-colors flex items-start gap-3 ${
                  selectedFormat === option.value ? 'bg-green-50' : ''
                }`}
              >
                <div className={`mt-0.5 ${selectedFormat === option.value ? 'text-green-600' : 'text-gray-500'}`}>
                  {option.icon}
                </div>
                <div className="flex-1">
                  <div className={`font-medium ${selectedFormat === option.value ? 'text-green-900' : 'text-gray-900'}`}>
                    {option.label}
                  </div>
                  <div className="text-xs text-gray-500">
                    {option.description}
                  </div>
                </div>
                {selectedFormat === option.value && (
                  <div className="mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-green-600"></div>
                  </div>
                )}
              </button>
            ))}
          </div>
          <div className="border-t-2 border-gray-200 p-3">
            <div className="text-xs text-gray-500">
              {filteredExpenses.length} expense{filteredExpenses.length !== 1 ? 's' : ''} will be exported
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
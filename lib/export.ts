import { Expense } from '@/types/expense';
import { format } from 'date-fns';
import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

export type ExportFormat = 'csv' | 'json' | 'excel' | 'pdf';

// CSV Export
export function exportToCSV(expenses: Expense[]): string {
  if (expenses.length === 0) return '';
  
  const headers = ['Date', 'Amount', 'Category', 'Description', 'Created At', 'Updated At'];
  const rows = expenses.map(exp => [
    format(new Date(exp.date), 'yyyy-MM-dd'),
    exp.amount.toFixed(2),
    exp.category,
    `"${exp.description.replace(/"/g, '""')}"`,
    format(new Date(exp.createdAt), 'yyyy-MM-dd HH:mm:ss'),
    format(new Date(exp.updatedAt), 'yyyy-MM-dd HH:mm:ss'),
  ]);
  
  return [headers, ...rows].map(row => row.join(',')).join('\n');
}

// JSON Export
export function exportToJSON(expenses: Expense[]): string {
  const exportData = expenses.map(exp => ({
    id: exp.id,
    date: exp.date,
    amount: exp.amount,
    category: exp.category,
    description: exp.description,
    createdAt: exp.createdAt,
    updatedAt: exp.updatedAt,
  }));
  
  return JSON.stringify(exportData, null, 2);
}

// Excel Export
export function exportToExcel(expenses: Expense[]): Blob {
  const worksheetData = expenses.map(exp => ({
    'Date': format(new Date(exp.date), 'yyyy-MM-dd'),
    'Amount': exp.amount,
    'Category': exp.category,
    'Description': exp.description,
    'Created At': format(new Date(exp.createdAt), 'yyyy-MM-dd HH:mm:ss'),
    'Updated At': format(new Date(exp.updatedAt), 'yyyy-MM-dd HH:mm:ss'),
  }));
  
  const worksheet = XLSX.utils.json_to_sheet(worksheetData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Expenses');
  
  // Apply column widths
  const columnWidths = [
    { wch: 12 }, // Date
    { wch: 10 }, // Amount
    { wch: 15 }, // Category
    { wch: 30 }, // Description
    { wch: 20 }, // Created At
    { wch: 20 }, // Updated At
  ];
  worksheet['!cols'] = columnWidths;
  
  // Generate buffer
  const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  return new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}

// PDF Export
export function exportToPDF(expenses: Expense[]): Blob {
  const doc = new jsPDF();
  
  // Add title
  doc.setFontSize(20);
  doc.text('Expense Report', 14, 20);
  
  // Add metadata
  doc.setFontSize(10);
  doc.text(`Generated: ${format(new Date(), 'yyyy-MM-dd HH:mm')}`, 14, 30);
  doc.text(`Total Expenses: ${expenses.length}`, 14, 36);
  
  const totalAmount = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  doc.text(`Total Amount: $${totalAmount.toFixed(2)}`, 14, 42);
  
  // Prepare table data
  const tableData = expenses.map(exp => [
    format(new Date(exp.date), 'yyyy-MM-dd'),
    `$${exp.amount.toFixed(2)}`,
    exp.category,
    exp.description.length > 30 ? exp.description.substring(0, 30) + '...' : exp.description,
  ]);
  
  // Add table using autoTable
  autoTable(doc, {
    head: [['Date', 'Amount', 'Category', 'Description']],
    body: tableData,
    startY: 48,
    headStyles: {
      fillColor: [75, 85, 99],
      textColor: 255,
      fontSize: 10,
      fontStyle: 'bold',
    },
    bodyStyles: {
      fontSize: 9,
    },
    alternateRowStyles: {
      fillColor: [245, 245, 245],
    },
    columnStyles: {
      0: { cellWidth: 30 },
      1: { cellWidth: 25, halign: 'right' },
      2: { cellWidth: 30 },
      3: { cellWidth: 'auto' },
    },
  });
  
  // Add summary by category
  const categoryTotals = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
    return acc;
  }, {} as Record<string, number>);
  
  // Get the final Y position from the previous table
  const finalY = (doc as any).lastAutoTable?.finalY || 50;
  
  if (finalY < 200) {
    doc.setFontSize(12);
    doc.text('Summary by Category', 14, finalY + 15);
    
    const summaryData = Object.entries(categoryTotals).map(([category, total]) => [
      category,
      `$${total.toFixed(2)}`,
      `${((total / totalAmount) * 100).toFixed(1)}%`,
    ]);
    
    autoTable(doc, {
      head: [['Category', 'Total', 'Percentage']],
      body: summaryData,
      startY: finalY + 20,
      headStyles: {
        fillColor: [75, 85, 99],
        textColor: 255,
        fontSize: 9,
        fontStyle: 'bold',
      },
      bodyStyles: {
        fontSize: 9,
      },
      columnStyles: {
        0: { cellWidth: 50 },
        1: { cellWidth: 30, halign: 'right' },
        2: { cellWidth: 30, halign: 'right' },
      },
    });
  }
  
  // Convert to blob
  const pdfBlob = doc.output('blob');
  return pdfBlob;
}

// Generic download function
export function downloadFile(data: string | Blob, filename: string, mimeType?: string): void {
  let blob: Blob;
  
  if (data instanceof Blob) {
    blob = data;
  } else {
    blob = new Blob([data], { type: mimeType || 'text/plain;charset=utf-8;' });
  }
  
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  // Clean up the URL object
  URL.revokeObjectURL(url);
}

// Main export function
export function exportExpenses(expenses: Expense[], exportFormat: ExportFormat): void {
  if (expenses.length === 0) {
    alert('No expenses to export');
    return;
  }
  
  const baseFilename = `expenses_${format(new Date(), 'yyyy-MM-dd')}`;
  
  switch (exportFormat) {
    case 'csv': {
      const csv = exportToCSV(expenses);
      downloadFile(csv, `${baseFilename}.csv`, 'text/csv;charset=utf-8;');
      break;
    }
    case 'json': {
      const json = exportToJSON(expenses);
      downloadFile(json, `${baseFilename}.json`, 'application/json;charset=utf-8;');
      break;
    }
    case 'excel': {
      const excel = exportToExcel(expenses);
      downloadFile(excel, `${baseFilename}.xlsx`);
      break;
    }
    case 'pdf': {
      const pdf = exportToPDF(expenses);
      downloadFile(pdf, `${baseFilename}.pdf`);
      break;
    }
    default:
      throw new Error(`Unsupported export format: ${exportFormat}`);
  }
}
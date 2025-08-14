import { Expense, ExpenseCategory } from '@/types/expense';
import { subDays, format } from 'date-fns';

const categories: ExpenseCategory[] = ['Food', 'Transportation', 'Entertainment', 'Shopping', 'Bills', 'Other'];

const sampleDescriptions: Record<ExpenseCategory, string[]> = {
  Food: ['Walmart grocery shopping', 'McDonald\'s dinner', 'Starbucks coffee', 'Chipotle lunch', 'Uber Eats food delivery', 'Target bakery items', 'Whole Foods groceries', 'Subway sandwich', 'Pizza Hut delivery', 'Kroger supermarket'],
  Transportation: ['Shell gas station', 'Uber ride downtown', 'Metro bus ticket', 'Amtrak train pass', 'BP gas station', 'Lyft ride to airport', 'Exxon fuel purchase', 'Parking garage fee', 'Car wash service', 'Auto repair shop'],
  Entertainment: ['AMC movie tickets', 'Spotify concert', 'Netflix subscription', 'Steam gaming', 'NBA sports event', 'Local museum visit', 'Apple Music subscription', 'Disney+ streaming', 'Xbox Game Pass', 'Concert venue'],
  Shopping: ['Target clothing', 'Best Buy electronics', 'Amazon books', 'Home Depot decor', 'Amazon gifts', 'Amazon online shopping', 'Costco bulk items', 'Macy\'s apparel', 'Home improvement store', 'Electronics retailer'],
  Bills: ['Electric utility company', 'Comcast internet', 'Verizon phone bill', 'Water utility', 'State Farm insurance', 'Apartment rent payment', 'AT&T wireless', 'Gas utility bill', 'Trash collection service', 'HOA fees'],
  Other: ['CVS pharmacy', 'PetSmart pet supplies', 'Red Cross donation', 'Miscellaneous purchase', 'Bank of America fee', 'Microsoft subscription', 'Walgreens pharmacy', 'Veterinary clinic', 'Gym membership', 'Professional services'],
};

export function generateSampleData(count: number = 30): Expense[] {
  const expenses: Expense[] = [];
  const now = new Date();

  for (let i = 0; i < count; i++) {
    const daysAgo = Math.floor(Math.random() * 90);
    const date = subDays(now, daysAgo);
    const category = categories[Math.floor(Math.random() * categories.length)];
    const descriptions = sampleDescriptions[category];
    const description = descriptions[Math.floor(Math.random() * descriptions.length)];
    
    const baseAmount = {
      Food: [10, 50],
      Transportation: [5, 80],
      Entertainment: [15, 100],
      Shopping: [20, 200],
      Bills: [50, 500],
      Other: [10, 150],
    };

    const [min, max] = baseAmount[category];
    const amount = Math.random() * (max - min) + min;

    expenses.push({
      id: crypto.randomUUID(),
      amount: Math.round(amount * 100) / 100,
      category,
      description,
      date: date.toISOString(),
      createdAt: date.toISOString(),
      updatedAt: date.toISOString(),
    });
  }

  return expenses.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function loadSampleData(): void {
  if (typeof window === 'undefined') return;
  
  const existingData = localStorage.getItem('expense_tracker_data');
  if (existingData) {
    const response = confirm('This will replace your existing data with sample data. Continue?');
    if (!response) return;
  }

  const sampleExpenses = generateSampleData(30);
  localStorage.setItem('expense_tracker_data', JSON.stringify(sampleExpenses));
  window.location.reload();
}
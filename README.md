# Expense Tracker

A modern expense tracking application with a hand-drawn, sketch-style aesthetic. Built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

- **Expense Management**: Add, edit, and delete expenses with ease
- **Smart Filtering**: Search and filter expenses by date, category, vendor, and amount
- **Analytics Dashboard**: Visualize spending patterns with custom sketch-style charts
- **Category Insights**: Track spending across different categories (Food, Transportation, Entertainment, Shopping, Bills, Other)
- **Vendor Analysis**: See your top spending vendors and transaction patterns
- **Data Export**: Export your expense data to CSV format
- **Local Storage**: All data stored securely in your browser's localStorage
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

- **Framework**: Next.js 15 with App Router and Turbopack
- **Language**: TypeScript with strict mode
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **Data Persistence**: Browser localStorage
- **Charts**: Custom SVG-based sketch-style charts
- **Icons**: Lucide React and React Icons
- **Date Handling**: date-fns

## Getting Started

### Prerequisites

- Node.js 18.0 or higher
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd expense-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

### Available Scripts

```bash
# Development server with Turbopack
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## Project Structure

```
expense-tracker/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Main application page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Dashboard.tsx      # Analytics dashboard
│   ├── ExpenseForm.tsx    # Add/edit expense form
│   ├── ExpenseList.tsx    # Expense table view
│   ├── ExpenseFilters.tsx # Search and filter controls
│   ├── ExportButton.tsx   # CSV export functionality
│   ├── SketchBarChart.tsx # Custom sketch-style bar chart
│   ├── SketchDonutChart.tsx # Custom sketch-style donut chart
│   ├── TopCategories.tsx  # Category spending analysis
│   └── TopVendors.tsx     # Vendor spending analysis
├── contexts/              # React contexts
│   └── ExpenseContext.tsx # Global expense state management
├── lib/                   # Utility functions
│   ├── storage.ts         # localStorage operations
│   ├── export.ts          # CSV export logic
│   ├── utils.ts           # Helper functions
│   └── sample-data.ts     # Sample expense data
├── types/                 # TypeScript type definitions
│   └── expense.ts         # Expense-related types
└── public/                # Static assets
```

## Features Overview

### Dashboard
- View total expenses, monthly trends, and category breakdowns
- Interactive sketch-style charts with hand-drawn aesthetic
- Real-time updates as you add or modify expenses

### Expense Management
- Add new expenses with vendor, amount, category, date, and notes
- Edit existing expenses inline
- Delete expenses with confirmation
- All changes persist in localStorage

### Filtering & Search
- Search expenses by vendor name or notes
- Filter by date range (This Week, This Month, Last 3 Months, All Time)
- Filter by category (Food, Transportation, Entertainment, etc.)
- Filter by amount range

### Data Export
- Export all expenses to CSV format
- Includes all expense details: date, vendor, amount, category, notes
- Compatible with Excel and other spreadsheet applications

## Design Philosophy

The application features a unique hand-drawn, sketch-style aesthetic that makes financial tracking feel more approachable and less corporate. Key design elements include:

- Custom SVG charts with wobbly lines and asymmetric shapes
- Comic Sans MS font for a friendly, informal feel
- Vibrant color palette
- Subtle rotation transforms for a paper-like appearance
- Hand-drawn border effects

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Data Privacy

All expense data is stored locally in your browser's localStorage. No data is sent to external servers, ensuring complete privacy and security of your financial information.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

If you encounter any issues or have questions, please open an issue in the GitHub repository.
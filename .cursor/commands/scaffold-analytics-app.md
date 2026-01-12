# Scaffold Analytics Web Application

## Overview
Scaffold a complete analytics web application with Next.js, TypeScript, Tailwind CSS, and chart visualization capabilities. This creates a production-ready foundation for building data dashboards.

## Project Structure
Create a Next.js 14+ project with App Router, TypeScript, and the following structure:

```
project-root/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── api/
│   │   └── data/
│   │       └── route.ts
│   └── components/
│       ├── Dashboard.tsx
│       ├── ChartCard.tsx
│       ├── LineChart.tsx
│       ├── BarChart.tsx
│       └── DataTable.tsx
├── lib/
│   ├── data-loader.ts
│   └── utils.ts
├── data/
│   ├── sales-data.csv
│   ├── user-metrics.csv
│   └── performance-metrics.csv
├── public/
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
└── .env.local.example
```

## Implementation Steps

### 1. Initialize Next.js Project
- Use `create-next-app@latest` with TypeScript, Tailwind CSS, and App Router
- Set project name based on user input or default to "analytics-dashboard"

### 2. Install Dependencies
Install the following packages:
- `recharts` - Chart library
- `papaparse` - CSV parsing
- `date-fns` - Date utilities
- `clsx` - Conditional classnames

### 3. Create Data Loading Infrastructure
- Create `lib/data-loader.ts` to load and parse CSV files
- Implement functions to transform CSV data into chart-ready formats
- Add API route at `app/api/data/route.ts` to serve processed data

### 4. Build Core Components
- **Dashboard.tsx**: Main layout component with grid of chart cards
- **ChartCard.tsx**: Reusable card wrapper for charts with title and controls
- **LineChart.tsx**: Time-series line chart component using Recharts
- **BarChart.tsx**: Bar chart component for categorical data
- **DataTable.tsx**: Table component for displaying raw data

### 5. Create Sample Data Files
- Generate realistic CSV files in `data/` directory:
  - `sales-data.csv`: Sales metrics over time
  - `user-metrics.csv`: User engagement metrics
  - `performance-metrics.csv`: System performance metrics

### 6. Style Configuration
- Configure Tailwind with custom colors matching EXL brand guidelines
- Set up dark mode support
- Create responsive grid layouts

### 7. Main Page Implementation
- Create dashboard page at `app/page.tsx`
- Implement responsive grid layout
- Add data fetching and state management
- Include loading and error states

## Features to Include
- Responsive design (mobile, tablet, desktop)
- Dark mode support
- Real-time data updates capability
- Interactive charts with tooltips
- Data filtering and date range selection
- Export functionality (future enhancement)

## Code Quality Requirements
- Use TypeScript strict mode
- Follow EXL style guide rules
- Implement proper error handling
- Add loading states for async operations
- Use semantic HTML and accessible components

## Testing Considerations
- Ensure all components render without errors
- Verify CSV data loads correctly
- Test responsive breakpoints
- Validate chart interactions work

## Next Steps After Scaffolding
1. Review generated code structure
2. Customize chart types and data sources
3. Add authentication if needed
4. Configure production database
5. Set up CI/CD pipeline

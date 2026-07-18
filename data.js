export const mockTransactions = [
  { id: 1, category: 'Food', amount: 45, date: '2026-07-18', description: 'Lunch at Cafe' },
  { id: 2, category: 'Transport', amount: 25, date: '2026-07-18', description: 'Uber ride' },
  { id: 3, category: 'Shopping', amount: 120, date: '2026-07-17', description: 'Groceries' },
  { id: 4, category: 'Bills', amount: 200, date: '2026-07-16', description: 'Electricity' },
  { id: 5, category: 'Entertainment', amount: 60, date: '2026-07-15', description: 'Movie' },
];

export const mockGoals = [
  { id: 1, name: 'Emergency Fund', target: 10000, saved: 6500, deadline: '2026-12-31' },
  { id: 2, name: 'New Laptop', target: 1500, saved: 1200, deadline: '2026-09-15' },
  { id: 3, name: 'Vacation', target: 5000, saved: 2000, deadline: '2027-06-01' },
];

export const mockSuggestions = [
  { id: 1, current: 'Uber - $30/day', alternative: 'Bus - $8/day', savings: 22, category: 'Transport', impact: 'high', action: 'Use bus' },
  { id: 2, current: 'Restaurant - $15/day', alternative: 'Cook - $5/day', savings: 10, category: 'Food', impact: 'medium', action: 'Cook at home' },
  { id: 3, current: 'Coffee Shop - $6/day', alternative: 'Brew at Home - $1/day', savings: 5, category: 'Food', impact: 'low', action: 'Make coffee' },
];

export const weeklyData = [
  { day: 'Mon', spent: 45, budget: 60 },
  { day: 'Tue', spent: 30, budget: 60 },
  { day: 'Wed', spent: 55, budget: 60 },
  { day: 'Thu', spent: 40, budget: 60 },
  { day: 'Fri', spent: 70, budget: 60 },
  { day: 'Sat', spent: 80, budget: 60 },
  { day: 'Sun', spent: 35, budget: 60 },
];

export const monthlyData = [
  { week: 'W1', spent: 350, budget: 500 },
  { week: 'W2', spent: 420, budget: 500 },
  { week: 'W3', spent: 380, budget: 500 },
  { week: 'W4', spent: 450, budget: 500 },
];

export const incomeOpportunities = [
  { id: 1, title: 'Freelance Design', rate: '$50/hr', source: 'Upwork' },
  { id: 2, title: 'Data Entry', rate: '$25/hr', source: 'Fiverr' },
  { id: 3, title: 'Content Writing', rate: '$30/hr', source: 'Freelancer' },
];
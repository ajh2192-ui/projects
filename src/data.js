export const travelers = [
  {
    id: 'TRV-1042',
    name: 'Maya Chen',
    role: 'Sales Director',
    department: 'Enterprise Sales',
    homeBase: 'Seattle, WA',
    status: 'In transit',
    trips: 7,
    spend: 18420,
    compliance: 96,
  },
  {
    id: 'TRV-1178',
    name: 'Jon Bell',
    role: 'Implementation Lead',
    department: 'Customer Success',
    homeBase: 'Austin, TX',
    status: 'Ready',
    trips: 5,
    spend: 12680,
    compliance: 91,
  },
  {
    id: 'TRV-1205',
    name: 'Priya Nair',
    role: 'Finance Partner',
    department: 'Finance',
    homeBase: 'New York, NY',
    status: 'Needs review',
    trips: 4,
    spend: 9340,
    compliance: 83,
  },
];

export const trips = [
  {
    id: 'EXP-2026-018',
    traveler: 'Maya Chen',
    destination: 'London, UK',
    purpose: 'Customer renewal summit',
    dates: 'Aug 12–18',
    budget: 7200,
    actual: 6815,
    status: 'Approved',
  },
  {
    id: 'EXP-2026-023',
    traveler: 'Jon Bell',
    destination: 'Chicago, IL',
    purpose: 'Onsite deployment',
    dates: 'Sep 3–7',
    budget: 3100,
    actual: 2875,
    status: 'Submitted',
  },
  {
    id: 'EXP-2026-031',
    traveler: 'Priya Nair',
    destination: 'Denver, CO',
    purpose: 'Quarterly budget audit',
    dates: 'Oct 20–23',
    budget: 2600,
    actual: 2920,
    status: 'Exception',
  },
];

export const expenseCategories = [
  { label: 'Airfare', amount: 42800, trend: '+8%', color: '#2563eb' },
  { label: 'Lodging', amount: 36150, trend: '+3%', color: '#7c3aed' },
  { label: 'Meals', amount: 14840, trend: '-2%', color: '#059669' },
  { label: 'Ground transport', amount: 9250, trend: '+5%', color: '#ea580c' },
  { label: 'Other', amount: 6110, trend: '-6%', color: '#64748b' },
];

export const policyItems = [
  'Automated receipt matching and missing receipt alerts',
  'Per-diem, mileage, currency, and exception tracking',
  'Department, traveler, client, and project cost allocation',
  'Approval workflow visibility from draft through reimbursement',
];

export const annualSpend = [
  { month: 'Jan', amount: 7400 },
  { month: 'Feb', amount: 9200 },
  { month: 'Mar', amount: 11300 },
  { month: 'Apr', amount: 8700 },
  { month: 'May', amount: 12600 },
  { month: 'Jun', amount: 13900 },
  { month: 'Jul', amount: 15100 },
  { month: 'Aug', amount: 16800 },
  { month: 'Sep', amount: 14200 },
  { month: 'Oct', amount: 11900 },
  { month: 'Nov', amount: 9800 },
  { month: 'Dec', amount: 7600 },
];

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getDashboardMetrics() {
  const totalTravelerSpend = travelers.reduce((sum, traveler) => sum + traveler.spend, 0);
  const plannedBudget = trips.reduce((sum, trip) => sum + trip.budget, 0);
  const actualTripSpend = trips.reduce((sum, trip) => sum + trip.actual, 0);
  const annualTotal = annualSpend.reduce((sum, month) => sum + month.amount, 0);

  return {
    totalTravelerSpend,
    plannedBudget,
    actualTripSpend,
    annualTotal,
    variance: plannedBudget - actualTripSpend,
    openExceptions: trips.filter((trip) => trip.status === 'Exception').length,
  };
}

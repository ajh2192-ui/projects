import { annualSpend, expenseCategories, formatCurrency, getDashboardMetrics, policyItems, travelers, trips } from './data.js';

const metrics = getDashboardMetrics();
const maxMonth = Math.max(...annualSpend.map((item) => item.amount));
const totalCategorySpend = expenseCategories.reduce((sum, category) => sum + category.amount, 0);

document.querySelector('#metrics').innerHTML = [
  ['Year-to-date spend', formatCurrency(metrics.annualTotal), 'Across all departments'],
  ['Trip budget variance', formatCurrency(metrics.variance), 'Remaining across active trips'],
  ['Tracked travelers', travelers.length, 'With profiles and compliance scores'],
  ['Open exceptions', metrics.openExceptions, 'Need policy or budget review'],
].map(([label, value, helper]) => `<article class="metric-card"><span>${label}</span><strong>${value}</strong><p>${helper}</p></article>`).join('');

document.querySelector('[data-travelers]').innerHTML = travelers.map((traveler) => `
  <article class="traveler-card">
    <div class="avatar" aria-hidden="true">${traveler.name.split(' ').map((part) => part[0]).join('')}</div>
    <div><h3>${traveler.name}</h3><p>${traveler.role} • ${traveler.department}</p><small>${traveler.homeBase} · ${traveler.id}</small></div>
    <div class="traveler-stats"><strong>${formatCurrency(traveler.spend)}</strong><span>${traveler.trips} trips · ${traveler.compliance}% compliant</span><em>${traveler.status}</em></div>
  </article>`).join('');

document.querySelector('[data-policy]').innerHTML = policyItems.map((item) => `<li>${item}</li>`).join('');
document.querySelector('[data-actual]').textContent = `Actual spend: ${formatCurrency(metrics.actualTripSpend)}`;
document.querySelector('[data-trips]').innerHTML = trips.map((trip) => `
  <tr><td>${trip.id}</td><td>${trip.traveler}</td><td>${trip.destination}</td><td>${trip.purpose}</td><td>${trip.dates}</td><td>${formatCurrency(trip.budget)}</td><td>${formatCurrency(trip.actual)}</td><td><span class="status ${trip.status.toLowerCase()}">${trip.status}</span></td></tr>`).join('');

document.querySelector('[data-chart]').innerHTML = annualSpend.map((month) => `<div class="bar-column"><span class="bar" style="height: ${(month.amount / maxMonth) * 100}%" title="${formatCurrency(month.amount)}"></span><small>${month.month}</small></div>`).join('');
document.querySelector('[data-categories]').innerHTML = expenseCategories.map((category) => `<div class="category-row"><div><strong>${category.label}</strong><span>${category.trend} vs last year</span></div><div class="category-meter"><span style="width: ${(category.amount / totalCategorySpend) * 100}%; background: ${category.color}"></span></div><b>${formatCurrency(category.amount)}</b></div>`).join('');

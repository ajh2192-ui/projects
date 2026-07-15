import test from 'node:test';
import assert from 'node:assert/strict';
import { annualSpend, formatCurrency, getDashboardMetrics, trips } from '../src/data.js';

test('dashboard metrics summarize travel data', () => {
  const metrics = getDashboardMetrics();
  const expectedAnnualTotal = annualSpend.reduce((sum, month) => sum + month.amount, 0);
  const expectedBudget = trips.reduce((sum, trip) => sum + trip.budget, 0);
  const expectedActual = trips.reduce((sum, trip) => sum + trip.actual, 0);

  assert.equal(metrics.annualTotal, expectedAnnualTotal);
  assert.equal(metrics.plannedBudget, expectedBudget);
  assert.equal(metrics.actualTripSpend, expectedActual);
  assert.equal(metrics.variance, expectedBudget - expectedActual);
  assert.equal(metrics.openExceptions, 1);
});

test('currency values are formatted for reporting', () => {
  assert.equal(formatCurrency(123456), '$123,456');
});

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { calculateAffordability, calculateMortgage, formatCurrency } from '@/lib/utils';

export default function CalculatorPage() {
  const router = useRouter();
  const [monthlyIncome, setMonthlyIncome] = useState(250000);
  const [rentOrMortgage, setRentOrMortgage] = useState(45000);
  const [commute, setCommute] = useState(8000);
  const [utilities, setUtilities] = useState(6500);
  const [maintenance, setMaintenance] = useState(5000);
  const [loanAmount, setLoanAmount] = useState(13000000);
  const [interestRate, setInterestRate] = useState(12.5);
  const [loanTerm, setLoanTerm] = useState(15);

  const totalMonthlyCost = rentOrMortgage + commute + utilities + maintenance;
  const afford = calculateAffordability(monthlyIncome, totalMonthlyCost);
  const monthlyPayment = calculateMortgage(loanAmount, interestRate, loanTerm);

  const getAffordabilityColor = () => {
    if (afford.status === 'healthy') return 'text-primary';
    if (afford.status === 'tight') return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <main className="min-h-screen pt-20 bg-surface">
      <div className="max-w-6xl mx-auto px-8 py-12">
        {/* Header */}
        <div className="mb-12 flex items-center justify-between">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-primary hover:underline mb-4"
          >
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
            Back
          </button>
        </div>
        {/* Title Section */}
        <div className="mb-12">
          <h1 className="text-4xl font-headline text-primary mb-4">Financial Calculator</h1>
          <p className="text-on-surface-variant text-lg">Calculate your true housing costs and affordability</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Form */}
          <div className="lg:col-span-2">
            <div className="bg-surface-container rounded-3xl p-8">
              <h2 className="text-2xl font-headline text-on-surface mb-8">Your Information</h2>

              {/* Income Section */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-on-surface mb-4">Income</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-on-surface mb-2">Monthly Income (KES)</label>
                    <input
                      type="number"
                      value={monthlyIncome}
                      onChange={(e) => setMonthlyIncome(Number(e.target.value))}
                      className="w-full px-4 py-3 border border-outline-variant rounded-lg focus:outline-none focus:border-primary"
                    />
                    <p className="text-xs text-on-surface-variant mt-2">Estimated from M-Pesa history or entered manually</p>
                  </div>
                </div>
              </div>

              {/* Housing Costs */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-on-surface mb-4">Monthly Housing Costs</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-on-surface mb-2">Rent or Mortgage Payment (KES)</label>
                    <input
                      type="number"
                      value={rentOrMortgage}
                      onChange={(e) => setRentOrMortgage(Number(e.target.value))}
                      className="w-full px-4 py-3 border border-outline-variant rounded-lg focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-on-surface mb-2">Commute Costs (KES)</label>
                    <input
                      type="number"
                      value={commute}
                      onChange={(e) => setCommute(Number(e.target.value))}
                      className="w-full px-4 py-3 border border-outline-variant rounded-lg focus:outline-none focus:border-primary"
                    />
                    <p className="text-xs text-on-surface-variant mt-1">Fuel, transport, vehicle maintenance</p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-on-surface mb-2">Utilities (KES)</label>
                    <input
                      type="number"
                      value={utilities}
                      onChange={(e) => setUtilities(Number(e.target.value))}
                      className="w-full px-4 py-3 border border-outline-variant rounded-lg focus:outline-none focus:border-primary"
                    />
                    <p className="text-xs text-on-surface-variant mt-1">Water, electricity, internet</p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-on-surface mb-2">Maintenance Buffer (KES)</label>
                    <input
                      type="number"
                      value={maintenance}
                      onChange={(e) => setMaintenance(Number(e.target.value))}
                      className="w-full px-4 py-3 border border-outline-variant rounded-lg focus:outline-none focus:border-primary"
                    />
                    <p className="text-xs text-on-surface-variant mt-1">Repairs, insurance, property tax</p>
                  </div>
                </div>
              </div>

              {/* Mortgage Calculator */}
              <div className="mb-8 p-6 bg-surface-container-low rounded-2xl border border-outline-variant">
                <h3 className="text-lg font-semibold text-on-surface mb-4">Mortgage Calculator</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-on-surface mb-2">Loan Amount (KES)</label>
                    <input
                      type="number"
                      value={loanAmount}
                      onChange={(e) => setLoanAmount(Number(e.target.value))}
                      className="w-full px-4 py-3 border border-outline-variant rounded-lg focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-on-surface mb-2">Interest Rate (%)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={interestRate}
                        onChange={(e) => setInterestRate(Number(e.target.value))}
                        className="w-full px-4 py-3 border border-outline-variant rounded-lg focus:outline-none focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-on-surface mb-2">Loan Term (Years)</label>
                      <input
                        type="number"
                        value={loanTerm}
                        onChange={(e) => setLoanTerm(Number(e.target.value))}
                        className="w-full px-4 py-3 border border-outline-variant rounded-lg focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Results Sidebar */}
          <div className="space-y-6">
            {/* Total Monthly Cost */}
            <div className="bg-surface-container rounded-xl p-8">
              <p className="text-sm text-on-surface-variant mb-2 uppercase font-bold">Total Monthly Cost</p>
              <p className="text-3xl font-bold text-primary mb-6">{formatCurrency(totalMonthlyCost)}</p>

              {/* Breakdown */}
              <div className="space-y-3 mb-6 pb-6 border-b border-outline-variant">
                <div className="flex justify-between text-sm">
                  <span className="text-on-surface-variant">Rent/Mortgage</span>
                  <span className="font-semibold text-on-surface">{formatCurrency(rentOrMortgage)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-on-surface-variant">Commute</span>
                  <span className="font-semibold text-on-surface">{formatCurrency(commute)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-on-surface-variant">Utilities</span>
                  <span className="font-semibold text-on-surface">{formatCurrency(utilities)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-on-surface-variant">Maintenance</span>
                  <span className="font-semibold text-on-surface">{formatCurrency(maintenance)}</span>
                </div>
              </div>

              {/* Affordability */}
              <div>
                <p className="text-xs text-on-surface-variant mb-2 uppercase font-bold">Affordability Ratio</p>
                <div className="flex items-end gap-2 mb-4">
                  <p className={`text-2xl font-bold ${getAffordabilityColor()}`}>
                    {(afford.ratio * 100).toFixed(1)}%
                  </p>
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded ${
                      afford.status === 'healthy'
                        ? 'bg-primary/20 text-primary'
                        : afford.status === 'tight'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {afford.status.toUpperCase()}
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant">
                  {afford.status === 'healthy' && 'Your housing costs are within healthy limits (< 35%)'}
                  {afford.status === 'tight' && 'Your housing costs are tight (35-50%). Consider increasing income or reducing costs.'}
                  {afford.status === 'unaffordable' && 'Your housing costs are too high (> 50%). This property may be unaffordable.'}
                </p>
              </div>
            </div>

            {/* Mortgage Estimate */}
            <div className="bg-surface-container rounded-xl p-8">
              <p className="text-sm text-on-surface-variant mb-2 uppercase font-bold">Monthly Mortgage Payment</p>
              <p className="text-3xl font-bold text-primary mb-4">{formatCurrency(monthlyPayment)}</p>

              <div className="space-y-2 text-sm mb-4 pb-4 border-b border-outline-variant">
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Loan Amount</span>
                  <span className="font-semibold">{formatCurrency(loanAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Interest Rate</span>
                  <span className="font-semibold">{interestRate}% p.a.</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Term</span>
                  <span className="font-semibold">{loanTerm} years</span>
                </div>
              </div>

              <button className="w-full px-4 py-2 bg-primary text-on-primary rounded-lg text-sm font-semibold hover:bg-primary-dim transition-all">
                Get Pre-Approved
              </button>
            </div>

            {/* Recommendations */}
            <div className="bg-primary/10 rounded-3xl p-6 border border-primary/20">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary mt-1">tips_and_updates</span>
                <div>
                  <p className="font-semibold text-on-surface text-sm mb-2">Recommendation</p>
                  <p className="text-xs text-on-surface-variant">
                    {afford.status === 'healthy'
                      ? 'Your finances look great! You can proceed with this property.'
                      : 'Consider properties with a lower price point to improve affordability.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

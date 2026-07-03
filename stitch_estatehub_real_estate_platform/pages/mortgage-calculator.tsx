import Link from 'next/link';
import { useState } from 'react';

export default function MortgageCalculator() {
  const [homePrice, setHomePrice] = useState(300000);
  const [downPayment, setDownPayment] = useState(60000);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(30);

  const loanAmount = homePrice - downPayment;
  const monthlyRate = interestRate / 100 / 12;
  const numberOfPayments = loanTerm * 12;
  const monthlyPayment = (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments))) / (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-2xl space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-600">Mortgage Calculator</p>
            <h1 className="text-3xl font-bold">Calculate your payments</h1>
          </div>
          <Link href="/" className="text-sm font-semibold text-blue-600 hover:text-blue-700">Back to home</Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Home price</label>
              <input type="number" value={homePrice} onChange={(e) => setHomePrice(Number(e.target.value))} className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <input type="range" min="50000" max="2000000" value={homePrice} onChange={(e) => setHomePrice(Number(e.target.value))} className="w-full mt-3" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Down payment</label>
              <input type="number" value={downPayment} onChange={(e) => setDownPayment(Number(e.target.value))} className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <input type="range" min="0" max={homePrice} value={downPayment} onChange={(e) => setDownPayment(Number(e.target.value))} className="w-full mt-3" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Interest rate (%)</label>
              <input type="number" step="0.1" value={interestRate} onChange={(e) => setInterestRate(Number(e.target.value))} className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Loan term (years)</label>
              <select value={loanTerm} onChange={(e) => setLoanTerm(Number(e.target.value))} className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>15</option>
                <option>20</option>
                <option>30</option>
              </select>
            </div>
          </section>

          <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm space-y-6">
            <div className="rounded-xl bg-blue-50 p-6">
              <p className="text-xs uppercase tracking-[0.25em] text-blue-600 mb-2">Monthly payment</p>
              <p className="text-4xl font-bold text-blue-900">${monthlyPayment.toFixed(0).toLocaleString()}</p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50">
                <span className="text-sm text-slate-600">Loan amount</span>
                <span className="font-semibold text-slate-900">${loanAmount.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50">
                <span className="text-sm text-slate-600">Total interest</span>
                <span className="font-semibold text-slate-900">${(monthlyPayment * numberOfPayments - loanAmount).toFixed(0).toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50">
                <span className="text-sm text-slate-600">Total amount paid</span>
                <span className="font-semibold text-slate-900">${(monthlyPayment * numberOfPayments).toFixed(0).toLocaleString()}</span>
              </div>
            </div>

            <button className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700">
              Get pre-approved
            </button>
          </section>
        </div>
      </div>
    </main>
  );
}

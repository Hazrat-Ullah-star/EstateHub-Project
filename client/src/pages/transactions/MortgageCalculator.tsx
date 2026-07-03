import React, { useMemo, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Calculator, ShieldCheck, Landmark, Home } from 'lucide-react';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

export const MortgageCalculator: React.FC = () => {
  const location = useLocation();

  // Read initial home price from navigation state if available
  const initialHomePrice = location.state?.homePrice || 350000;

  const [homePrice, setHomePrice] = useState<number>(Number(initialHomePrice));
  const [downPayment, setDownPayment] = useState<number>(Math.floor(Number(initialHomePrice) * 0.2));
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [loanTerm, setLoanTerm] = useState<number>(30);

  // Extra charges state
  const [propertyTaxRate, setPropertyTaxRate] = useState<number>(1.2); // Annual percent of Home Price
  const [homeInsurance, setHomeInsurance] = useState<number>(1200);   // Annual fixed fee
  const [hoaFees, setHoaFees] = useState<number>(200);               // Monthly fee

  // Synchronize down payment if home price changes significantly to avoid out-of-bound down payment
  useEffect(() => {
    if (downPayment > homePrice) {
      setDownPayment(homePrice);
    }
  }, [homePrice]);

  const results = useMemo(() => {
    const price = homePrice || 0;
    const down = downPayment || 0;
    const rate = (interestRate || 0) / 100 / 12;
    const months = (loanTerm || 30) * 12;
    const principal = Math.max(price - down, 0);

    if (principal <= 0 || rate <= 0 || months <= 0) {
      return {
        monthlyPrincipalInterest: 0,
        monthlyPropertyTax: 0,
        monthlyInsurance: 0,
        monthlyHoa: 0,
        totalMonthly: 0,
        totalInterest: 0,
        totalCost: 0,
        principal,
      };
    }

    // Standard Amortization Formula: P * [r(1+r)^n] / [(1+r)^n - 1]
    const monthlyPrincipalInterest = (principal * rate * Math.pow(1 + rate, months)) / (Math.pow(1 + rate, months) - 1);
    
    // Extra monthly calculations
    const monthlyPropertyTax = (price * (propertyTaxRate / 100)) / 12;
    const monthlyInsurance = homeInsurance / 12;
    const monthlyHoa = hoaFees;

    const totalMonthly = monthlyPrincipalInterest + monthlyPropertyTax + monthlyInsurance + monthlyHoa;
    const totalInterest = (monthlyPrincipalInterest * months) - principal;
    const totalCost = totalMonthly * months;

    return {
      monthlyPrincipalInterest,
      monthlyPropertyTax,
      monthlyInsurance,
      monthlyHoa,
      totalMonthly,
      totalInterest,
      totalCost,
      principal,
    };
  }, [homePrice, downPayment, interestRate, loanTerm, propertyTaxRate, homeInsurance, hoaFees]);

  const downPaymentPercent = homePrice > 0 ? ((downPayment / homePrice) * 100).toFixed(1) : '0';

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in max-w-5xl mx-auto px-4 md:px-0">
      <div className="flex items-center gap-3">
        <Calculator className="h-8 w-8 text-blue-600 animate-pulse" />
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Interactive Mortgage Calculator</h1>
          <p className="text-slate-500 text-sm mt-0.5">Real-time payment estimation including taxes, insurance, and service fees.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Input Details - Left */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <Card className="glass-card p-6 flex flex-col gap-5 border border-slate-100 shadow-lg bg-white/70 backdrop-blur-md">
            <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center gap-2">
              <Home className="h-5 w-5 text-blue-500" /> Core Property & Loan Parameters
            </h3>

            {/* Home Price Input & Slider */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold text-slate-700">Home Price</label>
                <div className="relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-slate-500 text-xs">$</span>
                  </div>
                  <input
                    type="number"
                    value={homePrice}
                    onChange={(e) => setHomePrice(Math.max(0, Number(e.target.value)))}
                    className="block w-36 pl-7 pr-3 py-1.5 text-sm border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
              <input
                type="range"
                min="50000"
                max="2500000"
                step="5000"
                value={homePrice}
                onChange={(e) => setHomePrice(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            {/* Down Payment Input & Slider */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold text-slate-700">
                  Down Payment <span className="text-xs font-normal text-slate-400">({downPaymentPercent}%)</span>
                </label>
                <div className="relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-slate-500 text-xs">$</span>
                  </div>
                  <input
                    type="number"
                    value={downPayment}
                    onChange={(e) => setDownPayment(Math.min(homePrice, Math.max(0, Number(e.target.value))))}
                    className="block w-36 pl-7 pr-3 py-1.5 text-sm border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
              <input
                type="range"
                min="0"
                max={homePrice}
                step="1000"
                value={downPayment}
                onChange={(e) => setDownPayment(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            {/* Interest Rate Input & Slider */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold text-slate-700">Annual Interest Rate</label>
                <div className="relative rounded-md shadow-sm">
                  <input
                    type="number"
                    step="0.05"
                    value={interestRate}
                    onChange={(e) => setInterestRate(Math.max(0, Number(e.target.value)))}
                    className="block w-24 px-3 py-1.5 text-sm border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-right"
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <span className="text-slate-500 text-xs">%</span>
                  </div>
                </div>
              </div>
              <input
                type="range"
                min="1"
                max="15"
                step="0.05"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            {/* Loan Duration Selector */}
            <div className="flex flex-col gap-2">
              <label htmlFor="loanTerm" className="text-sm font-semibold text-slate-700">
                Loan Duration (Years)
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[10, 15, 20, 30].map((years) => (
                  <button
                    key={years}
                    type="button"
                    onClick={() => setLoanTerm(years)}
                    className={`py-2 text-xs font-bold rounded-lg border transition-all ${
                      loanTerm === years
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {years} Years
                  </button>
                ))}
              </div>
            </div>
          </Card>

          {/* Extra Monthly Charges Card */}
          <Card className="glass-card p-6 flex flex-col gap-5 border border-slate-100 shadow-lg bg-white/70 backdrop-blur-md">
            <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-500" /> Extra Charges & Fees
            </h3>

            {/* Property Tax */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-slate-700">Property Tax Rate (Annual)</span>
                  <span className="text-[10px] text-slate-400">Estimated monthly: ${Math.round(results.monthlyPropertyTax)}</span>
                </div>
                <div className="relative rounded-md shadow-sm">
                  <input
                    type="number"
                    step="0.05"
                    value={propertyTaxRate}
                    onChange={(e) => setPropertyTaxRate(Math.max(0, Number(e.target.value)))}
                    className="block w-24 px-3 py-1.5 text-sm border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-right"
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <span className="text-slate-500 text-xs">%</span>
                  </div>
                </div>
              </div>
              <input
                type="range"
                min="0"
                max="3"
                step="0.05"
                value={propertyTaxRate}
                onChange={(e) => setPropertyTaxRate(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>

            {/* Home Insurance */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-slate-700">Home Insurance (Annual)</span>
                  <span className="text-[10px] text-slate-400">Estimated monthly: ${Math.round(results.monthlyInsurance)}</span>
                </div>
                <div className="relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-slate-500 text-xs">$</span>
                  </div>
                  <input
                    type="number"
                    value={homeInsurance}
                    onChange={(e) => setHomeInsurance(Math.max(0, Number(e.target.value)))}
                    className="block w-28 pl-7 pr-3 py-1.5 text-sm border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
              <input
                type="range"
                min="0"
                max="5000"
                step="100"
                value={homeInsurance}
                onChange={(e) => setHomeInsurance(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>

            {/* HOA/Service Fees */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-slate-700">HOA & Service Fees (Monthly)</span>
                  <span className="text-[10px] text-slate-400">Maintenance & communal charges</span>
                </div>
                <div className="relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-slate-500 text-xs">$</span>
                  </div>
                  <input
                    type="number"
                    value={hoaFees}
                    onChange={(e) => setHoaFees(Math.max(0, Number(e.target.value)))}
                    className="block w-28 pl-7 pr-3 py-1.5 text-sm border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
              <input
                type="range"
                min="0"
                max="1500"
                step="25"
                value={hoaFees}
                onChange={(e) => setHoaFees(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>
          </Card>
        </div>

        {/* Breakdown & Calculations - Right */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <Card className="glass-card p-6 flex flex-col gap-6 border border-slate-100 shadow-xl bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/10 rounded-full blur-[40px] pointer-events-none"></div>

            <h3 className="font-bold text-base border-b border-white/10 pb-3 flex items-center gap-2">
              <Landmark className="h-5 w-5 text-blue-400" /> Estimated Monthly Payment
            </h3>

            <div className="text-center py-4 flex flex-col items-center">
              <p className="text-xs text-white/60 uppercase font-bold tracking-wider mb-1">Total Monthly Payment</p>
              <p className="text-5xl font-black text-blue-400 tracking-tight">
                ${results.totalMonthly.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </p>
              <span className="mt-3">
                <Badge variant="info">
                  {loanTerm}-Year Fixed @ {interestRate}%
                </Badge>
              </span>
            </div>

            {/* Breakdown Bars */}
            <div className="flex flex-col gap-4 border-t border-white/10 pt-4">
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-white/70">Principal & Interest</span>
                  <span>${Math.round(results.monthlyPrincipalInterest).toLocaleString()}</span>
                </div>
                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-blue-500 h-full"
                    style={{ width: `${(results.monthlyPrincipalInterest / results.totalMonthly) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-white/70">Property Tax</span>
                  <span>${Math.round(results.monthlyPropertyTax).toLocaleString()}</span>
                </div>
                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-emerald-500 h-full"
                    style={{ width: `${(results.monthlyPropertyTax / results.totalMonthly) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-white/70">Home Insurance</span>
                  <span>${Math.round(results.monthlyInsurance).toLocaleString()}</span>
                </div>
                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-orange-500 h-full"
                    style={{ width: `${(results.monthlyInsurance / results.totalMonthly) * 100}%` }}
                  ></div>
                </div>
              </div>

              {results.monthlyHoa > 0 && (
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-white/70">HOA & Service Fees</span>
                    <span>${Math.round(results.monthlyHoa).toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-purple-500 h-full"
                      style={{ width: `${(results.monthlyHoa / results.totalMonthly) * 100}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>

            {/* Historical Loan Stats */}
            <div className="grid grid-cols-2 gap-3 mt-4 border-t border-white/10 pt-4 text-xs">
              <div className="flex flex-col gap-1 bg-white/5 p-3 rounded-lg border border-white/5">
                <span className="text-white/60">Total Loan Amount</span>
                <span className="font-bold text-sm text-white">${results.principal.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="flex flex-col gap-1 bg-white/5 p-3 rounded-lg border border-white/5">
                <span className="text-white/60">Total Interest Payable</span>
                <span className="font-bold text-sm text-white">${results.totalInterest.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
              </div>
            </div>

            {/* Explicit Disclaimer */}
            <div className="text-[10px] text-white/50 leading-relaxed text-center mt-3 border-t border-white/5 pt-3">
              <strong>Disclaimer:</strong> Calculations are estimates only. This tool does not constitute an offer, pre-approval, or financial advice. Actual loan terms, interest rates, taxes, and insurance costs vary based on credit score, lender rules, and jurisdiction.
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default MortgageCalculator;

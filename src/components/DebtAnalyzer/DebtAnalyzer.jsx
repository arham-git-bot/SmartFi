import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { simulateNewLoan } from '../../utils/mockData';

const DebtAnalyzer = () => {
  const [loanAmount, setLoanAmount] = useState('');
  const [emi, setEmi] = useState('');
  const [months, setMonths] = useState('12');
  const [result, setResult] = useState(null);

  const analyzeLoan = () => {
    const analysis = simulateNewLoan({
      amount: parseInt(loanAmount),
      emi: parseInt(emi),
      months: parseInt(months),
    });
    setResult(analysis);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Debt Reality Check</h1>
      
      <div className="bg-white rounded-xl shadow-sm border p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Check New Loan Impact</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Loan Amount (₹)
            </label>
            <input
              type="number"
              value={loanAmount}
              onChange={(e) => setLoanAmount(e.target.value)}
              className="input"
              placeholder="50000"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Monthly EMI (₹)
            </label>
            <input
              type="number"
              value={emi}
              onChange={(e) => setEmi(e.target.value)}
              className="input"
              placeholder="5000"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Duration (Months)
            </label>
            <select
              value={months}
              onChange={(e) => setMonths(e.target.value)}
              className="input"
            >
              <option value="6">6 Months</option>
              <option value="12">12 Months</option>
              <option value="24">24 Months</option>
              <option value="36">36 Months</option>
            </select>
          </div>
        </div>
        
        <button
          onClick={analyzeLoan}
          disabled={!loanAmount || !emi}
          className="btn-primary w-full disabled:opacity-50"
        >
          Analyze Loan Impact
        </button>
      </div>

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-xl p-6 border ${
            result.approved ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
          }`}
        >
          <div className="flex items-start mb-4">
            {result.approved ? (
              <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
            ) : (
              <XCircle className="w-6 h-6 text-red-600 mr-3" />
            )}
            <div>
              <h3 className="font-semibold text-lg mb-2">{result.recommendation}</h3>
              <p className="text-gray-700">
                Debt-to-Income: {result.impact.before}% → {result.impact.after}%
              </p>
            </div>
          </div>
          
          {result.alternative && (
            <div className="bg-white rounded-lg p-4 mt-4">
              <p className="text-sm font-medium">💡 Alternative Suggestion:</p>
              <p className="text-sm text-gray-600 mt-1">{result.alternative}</p>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default DebtAnalyzer;
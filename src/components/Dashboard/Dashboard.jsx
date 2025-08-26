import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  TrendingUp, TrendingDown, AlertCircle, Shield, 
  CreditCard, PiggyBank, Calculator, ChevronRight,
  AlertTriangle, CheckCircle, XCircle
} from 'lucide-react';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Import mock data
import { 
  mockHealthScore, 
  mockDebts, 
  mockIncome, 
  mockSavings,
  mockTax,
  mockAlerts 
} from '../../utils/mockData';

const Dashboard = () => {
  const navigate = useNavigate();
  const [healthScore, setHealthScore] = useState(mockHealthScore.overall);
  const [alerts, setAlerts] = useState(mockAlerts);
  
  // Calculate key metrics
  const totalMonthlyDebt = mockDebts.reduce((sum, debt) => sum + (debt.emi || debt.minimumPayment || 0), 0);
  const debtToIncomeRatio = (totalMonthlyDebt / mockIncome.monthly.total * 100).toFixed(1);
  const emergencyFundProgress = ((mockSavings.emergency.current / mockSavings.emergency.target) * 100).toFixed(1);

  // Determine status colors
  const getStatusColor = (value, type) => {
    if (type === 'debt') {
      if (value < 30) return 'text-green-600 bg-green-50';
      if (value < 40) return 'text-yellow-600 bg-yellow-50';
      return 'text-red-600 bg-red-50';
    }
    if (type === 'savings') {
      if (value > 20) return 'text-green-600 bg-green-50';
      if (value > 10) return 'text-yellow-600 bg-yellow-50';
      return 'text-red-600 bg-red-50';
    }
    return 'text-gray-600 bg-gray-50';
  };

  const getHealthScoreColor = (score) => {
    if (score >= 75) return 'text-green-600';
    if (score >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  // Pie chart data for debt distribution
  const debtChartData = mockDebts.map(debt => ({
    name: debt.item || debt.provider,
    value: debt.emi || debt.minimumPayment || 0,
  }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  return (
    <div className="min-h-screen bg-gray-50 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900">
            Good afternoon, Raj! 👋
          </h1>
          <p className="text-gray-600 mt-1">
            Here's your financial health overview for today
          </p>
        </motion.div>

        {/* Alerts Section */}
        {alerts.filter(a => !a.read).length > 0 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6"
          >
            <div className={`rounded-lg p-4 border ${
              alerts[0].type === 'danger' ? 'bg-red-50 border-red-200' :
              alerts[0].type === 'warning' ? 'bg-yellow-50 border-yellow-200' :
              'bg-blue-50 border-blue-200'
            }`}>
              <div className="flex items-start">
                <AlertCircle className={`w-5 h-5 mt-0.5 mr-3 ${
                  alerts[0].type === 'danger' ? 'text-red-600' :
                  alerts[0].type === 'warning' ? 'text-yellow-600' :
                  'text-blue-600'
                }`} />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{alerts[0].title}</h3>
                  <p className="text-gray-700 text-sm mt-1">{alerts[0].message}</p>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                  <XCircle className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Health Score Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Financial Health Score</h2>
            <Shield className={`w-6 h-6 ${getHealthScoreColor(healthScore)}`} />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-baseline">
              <span className={`text-5xl font-bold ${getHealthScoreColor(healthScore)}`}>
                {healthScore}
              </span>
              <span className="text-gray-500 ml-2">/100</span>
            </div>
            
            <div className="flex-1 ml-8">
              <ResponsiveContainer width="100%" height={60}>
                <LineChart data={mockHealthScore.trend}>
                  <Line 
                    type="monotone" 
                    dataKey="score" 
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={{ fill: '#3b82f6', r: 3 }}
                  />
                  <Tooltip />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="text-center">
              <div className={`inline-flex items-center justify-center w-10 h-10 rounded-full ${
                debtToIncomeRatio < 30 ? 'bg-green-100' : debtToIncomeRatio < 40 ? 'bg-yellow-100' : 'bg-red-100'
              }`}>
                {debtToIncomeRatio < 30 ? <CheckCircle className="w-5 h-5 text-green-600" /> :
                 debtToIncomeRatio < 40 ? <AlertTriangle className="w-5 h-5 text-yellow-600" /> :
                 <XCircle className="w-5 h-5 text-red-600" />}
              </div>
              <p className="text-xs text-gray-600 mt-1">Debt Health</p>
            </div>
            
            <div className="text-center">
              <div className={`inline-flex items-center justify-center w-10 h-10 rounded-full ${
                mockHealthScore.breakdown.taxCompliance.status === 'safe' ? 'bg-green-100' : 'bg-yellow-100'
              }`}>
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-xs text-gray-600 mt-1">Tax Status</p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-red-100">
                <XCircle className="w-5 h-5 text-red-600" />
              </div>
              <p className="text-xs text-gray-600 mt-1">Emergency Fund</p>
            </div>
          </div>
        </motion.div>

        {/* Main Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          
          {/* Debt Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onClick={() => navigate('/debt')}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 cursor-pointer hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <CreditCard className="w-5 h-5 text-gray-600 mr-2" />
                <h3 className="font-semibold text-gray-900">Debt & BNPL</h3>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
            
            <div className="mb-4">
              <p className="text-3xl font-bold text-gray-900">
                ₹{totalMonthlyDebt.toLocaleString()}
                <span className="text-sm text-gray-500 font-normal">/month</span>
              </p>
              <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium mt-2 ${
                debtToIncomeRatio < 30 ? 'bg-green-100 text-green-800' :
                debtToIncomeRatio < 40 ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {debtToIncomeRatio}% of income
                {debtToIncomeRatio > 30 && <AlertTriangle className="w-3 h-3 ml-1" />}
              </div>
            </div>
            
            <div className="space-y-2">
              {mockDebts.slice(0, 3).map(debt => (
                <div key={debt.id} className="flex justify-between text-sm">
                  <span className="text-gray-600">{debt.item || debt.provider}</span>
                  <span className="font-medium">₹{(debt.emi || debt.minimumPayment || 0).toLocaleString()}</span>
                </div>
              ))}
            </div>
            
            {mockDebts.length > 3 && (
              <p className="text-xs text-primary-600 mt-3">
                +{mockDebts.length - 3} more debts →
              </p>
            )}
          </motion.div>

          {/* Tax Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <Calculator className="w-5 h-5 text-gray-600 mr-2" />
                <h3 className="font-semibold text-gray-900">Tax & Compliance</h3>
              </div>
              <span className="badge-safe">On Track</span>
            </div>
            
            <div className="mb-4">
              <p className="text-3xl font-bold text-gray-900">
                ₹{mockTax.currentYear.advance.toLocaleString()}
              </p>
              <p className="text-sm text-gray-500">Due Sept 15</p>
            </div>
            
            <div className="bg-green-50 rounded-lg p-3">
              <p className="text-sm font-medium text-green-900 mb-1">
                💡 Save ₹20,520 in taxes!
              </p>
              <p className="text-xs text-green-700">
                Claim internet, phone & fuel as business expenses
              </p>
            </div>
            
            <button className="w-full mt-4 py-2 text-sm font-medium text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors">
              View Tax Savings →
            </button>
          </motion.div>

          {/* Savings Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <PiggyBank className="w-5 h-5 text-gray-600 mr-2" />
                <h3 className="font-semibold text-gray-900">Savings & Goals</h3>
              </div>
              <span className="badge-danger">Critical</span>
            </div>
            
            <div className="mb-4">
              <p className="text-3xl font-bold text-gray-900">
                ₹{mockSavings.emergency.current.toLocaleString()}
              </p>
              <p className="text-sm text-gray-500">Emergency Fund</p>
              
              {/* Progress Bar */}
              <div className="mt-3">
                <div className="flex justify-between text-xs text-gray-600 mb-1">
                  <span>{emergencyFundProgress}%</span>
                  <span>₹{mockSavings.emergency.target.toLocaleString()}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-red-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${emergencyFundProgress}%` }}
                  />
                </div>
              </div>
            </div>
            
            <div className="bg-red-50 rounded-lg p-3">
              <p className="text-sm font-medium text-red-900 mb-1">
                ⚠️ High Risk Alert
              </p>
              <p className="text-xs text-red-700">
                You need 3 months of expenses saved. Current: 3 days only.
              </p>
            </div>
            
            <button className="w-full mt-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors">
              Start Saving Now →
            </button>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-primary-600 to-primary-500 rounded-xl p-6 text-white"
        >
          <h3 className="font-semibold text-lg mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button 
              onClick={() => navigate('/debt')}
              className="bg-white/20 backdrop-blur rounded-lg p-4 text-center hover:bg-white/30 transition-colors"
            >
              <CreditCard className="w-6 h-6 mx-auto mb-2" />
              <span className="text-sm">Check New Loan</span>
            </button>
            <button className="bg-white/20 backdrop-blur rounded-lg p-4 text-center hover:bg-white/30 transition-colors">
              <PiggyBank className="w-6 h-6 mx-auto mb-2" />
              <span className="text-sm">Save Money</span>
            </button>
            <button className="bg-white/20 backdrop-blur rounded-lg p-4 text-center hover:bg-white/30 transition-colors">
              <Calculator className="w-6 h-6 mx-auto mb-2" />
              <span className="text-sm">Tax Calculator</span>
            </button>
            <button 
              onClick={() => document.querySelector('[data-ai-chat-trigger]').click()}
              className="bg-white/20 backdrop-blur rounded-lg p-4 text-center hover:bg-white/30 transition-colors"
            >
              <AlertCircle className="w-6 h-6 mx-auto mb-2" />
              <span className="text-sm">Ask AI</span>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
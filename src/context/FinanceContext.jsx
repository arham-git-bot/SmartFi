// src/context/FinanceContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  mockHealthScore, 
  mockDebts, 
  mockIncome, 
  mockSavings, 
  mockTax 
} from '../utils/mockData';

const FinanceContext = createContext(null);

export const FinanceProvider = ({ children }) => {
  const [financialData, setFinancialData] = useState({
    healthScore: mockHealthScore,
    debts: mockDebts,
    income: mockIncome,
    savings: mockSavings,
    tax: mockTax,
    isLoading: false,
    error: null,
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setFinancialData(prev => ({
        ...prev,
        healthScore: {
          ...prev.healthScore,
          overall: Math.max(0, Math.min(100, prev.healthScore.overall + (Math.random() * 4 - 2)))
        }
      }));
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const updateDebt = (newDebt) => {
    setFinancialData(prev => ({
      ...prev,
      debts: [...prev.debts, newDebt]
    }));
  };

  const value = {
    ...financialData,
    updateDebt,
    setFinancialData,
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};
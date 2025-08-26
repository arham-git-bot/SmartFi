import React from 'react';
import { useNavigate } from 'react-router-dom';

const Onboarding = () => {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Welcome to FinGuard AI!</h1>
        <p className="text-gray-600 mb-6">Let's set up your financial profile.</p>
        
        <button 
          onClick={() => navigate('/dashboard')}
          className="w-full py-3 bg-gradient-to-r from-primary-600 to-primary-500 text-white font-medium rounded-lg hover:shadow-lg transition-all"
        >
          Get Started →
        </button>
      </div>
    </div>
  );
};

export default Onboarding;
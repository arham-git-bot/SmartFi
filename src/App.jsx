import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

// Page imports
import Dashboard from './components/Dashboard/Dashboard';
import DebtAnalyzer from './components/DebtAnalyzer/DebtAnalyzer';
import AIChat from './components/AIChat/AIChat';
import Login from './pages/Login';
import Onboarding from './pages/Onboarding';

// Layout imports
import Layout from './components/Layout/Layout';

// Context imports
import { AuthProvider } from './context/AuthContext';
import { FinanceProvider } from './context/FinanceContext';

// Mock authentication state
const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate auth check
    setTimeout(() => {
      const authToken = localStorage.getItem('authToken');
      setIsAuthenticated(!!authToken);
      setIsLoading(false);
    }, 500);
  }, []);

  return { isAuthenticated, isLoading, setIsAuthenticated };
};

// Loading component
const LoadingScreen = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center"
  >
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <h2 className="text-2xl font-bold text-primary-900 mb-2">FinGuard AI</h2>
      <p className="text-primary-600">Your Personal CFO is loading...</p>
    </div>
  </motion.div>
);

// Protected Route wrapper
const ProtectedRoute = ({ children, isAuthenticated }) => {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  const { isAuthenticated, isLoading, setIsAuthenticated } = useAuth();
  const [showAIChat, setShowAIChat] = useState(false);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <AuthProvider value={{ isAuthenticated, setIsAuthenticated }}>
      <FinanceProvider>
        <Router>
          <AnimatePresence mode="wait">
            <Routes>
              {/* Public Routes */}
              <Route
                path="/login"
                element={
                  isAuthenticated ?
                    <Navigate to="/dashboard" replace /> :
                    <Login setIsAuthenticated={setIsAuthenticated} />
                }
              />

              {/* Protected Routes */}
              <Route
                path="/"
                element={
                  <ProtectedRoute isAuthenticated={isAuthenticated}>
                    <Layout showAIChat={showAIChat} setShowAIChat={setShowAIChat}>
                      <Navigate to="/dashboard" replace />
                    </Layout>
                  </ProtectedRoute>
                }
              />

              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute isAuthenticated={isAuthenticated}>
                    <Layout showAIChat={showAIChat} setShowAIChat={setShowAIChat}>
                      <Dashboard />
                    </Layout>
                  </ProtectedRoute>
                }
              />

              <Route
                path="/debt"
                element={
                  <ProtectedRoute isAuthenticated={isAuthenticated}>
                    <Layout showAIChat={showAIChat} setShowAIChat={setShowAIChat}>
                      <DebtAnalyzer />
                    </Layout>
                  </ProtectedRoute>
                }
              />

              <Route
                path="/onboarding"
                element={
                  <ProtectedRoute isAuthenticated={isAuthenticated}>
                    <Onboarding />
                  </ProtectedRoute>
                }
              />

              {/* Catch all route */}
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </AnimatePresence>

          {/* Global AI Chat Overlay */}
          <AnimatePresence>
            {showAIChat && isAuthenticated && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="fixed bottom-4 right-4 z-50 w-96 max-w-[90vw]"
              >
                <AIChat onClose={() => setShowAIChat(false)} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Floating AI Button */}
          {isAuthenticated && !showAIChat && (
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowAIChat(true)}
              className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-full shadow-lg flex items-center justify-center z-40 hover:shadow-xl transition-shadow"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                />
              </svg>
            </motion.button>
          )}
        </Router>
      </FinanceProvider>
    </AuthProvider>
  );
}

export default App;
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Registration from './pages/Registration';
import Schemes from './pages/Schemes';
import UBICGenerator from './pages/UBICGenerator';
import Documents from './pages/Documents';
import Support from './pages/Support';
import SmartZones from './pages/SmartZones';
import ComplianceTracker from './pages/ComplianceTracker';
import CreditMarketplace from './pages/CreditMarketplace';
import ExportImport from './pages/ExportImport';
import Community from './pages/Community';
import InsolvencySupport from './pages/InsolvencySupport';

// Components
import Layout from './components/Layout';
import LoadingSpinner from './components/LoadingSpinner';
import GeminiChatWidget from './components/GeminiChatWidget';
//import ChatWidget from './components/ChatWidget';
//import ZoneMap from './pages/Zonemap';

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

const AppRoutes: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        <Route 
          path="/login" 
          element={user ? <Navigate to="/dashboard" replace /> : <Login />} 
        />
        <Route
          path="/"
          element={<Navigate to={user ? "/dashboard" : "/login"} replace />}
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/registration"
          element={
            <ProtectedRoute>
              <Layout>
                <Registration />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/schemes"
          element={
            <ProtectedRoute>
              <Layout>
                <Schemes />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/ubic"
          element={
            <ProtectedRoute>
              <Layout>
                <UBICGenerator />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/documents"
          element={
            <ProtectedRoute>
              <Layout>
                <Documents />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/support"
          element={
            <ProtectedRoute>
              <Layout>
                <Support />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/zones"
          element={
            <ProtectedRoute>
              <Layout>
                <SmartZones />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/compliance"
          element={
            <ProtectedRoute>
              <Layout>
                <ComplianceTracker />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/credit"
          element={
            <ProtectedRoute>
              <Layout>
                <CreditMarketplace />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/exim"
          element={
            <ProtectedRoute>
              <Layout>
                <ExportImport />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/community"
          element={
            <ProtectedRoute>
              <Layout>
                <Community />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/insolvency"
          element={
            <ProtectedRoute>
              <Layout>
                <InsolvencySupport />
              </Layout>
            </ProtectedRoute>
          }
        />
      </Routes>
      
      {/* Chat Widget - Available on all protected routes */}
      {user && <GeminiChatWidget />}
      
      {/* Toast notifications */}
      <Toaster position="top-right" />
    </div>
  );
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <LanguageProvider>
          <Router>
            <AppRoutes />
          </Router>
        </LanguageProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
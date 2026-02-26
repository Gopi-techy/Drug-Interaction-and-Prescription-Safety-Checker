import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// Components
import LandingPage from './components/Landing/LandingPage';
import Login from './components/Auth/Login';
import Dashboard from './components/Dashboard/Dashboard';
import PatientList from './components/Patient/PatientList';
import PatientDetails from './components/Patient/PatientDetails';
import AddPrescription from './components/Prescription/AddPrescription';
import PrescriptionChecker from './components/Prescription/PrescriptionChecker';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';

import './App.css';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner-large"></div>
        <p>Loading...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

// Layout Component
const AppLayout = ({ children }) => {
  return (
    <div className="app-layout">
      <Header />
      <div className="app-content">
        <Sidebar />
        <main className="main-content">
          {children}
        </main>
      </div>
    </div>
  );
};

// Main App Component
function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      {/* Public Routes */}
      <Route 
        path="/" 
        element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <LandingPage />} 
      />
      
      <Route 
        path="/login" 
        element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />} 
      />

      {/* Protected Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Dashboard />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/patients"
        element={
          <ProtectedRoute>
            <AppLayout>
              <PatientList />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/patients/:patientId"
        element={
          <ProtectedRoute>
            <AppLayout>
              <PatientDetails />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/patients/:patientId/prescribe"
        element={
          <ProtectedRoute>
            <AppLayout>
              <AddPrescription />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/check"
        element={
          <ProtectedRoute>
            <AppLayout>
              <PrescriptionChecker />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* Placeholder routes for future features */}
      <Route
        path="/drugs"
        element={
          <ProtectedRoute>
            <AppLayout>
              <div className="placeholder-page">
                <h2>Drug Database</h2>
                <p>Coming soon...</p>
              </div>
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/analytics"
        element={
          <ProtectedRoute>
            <AppLayout>
              <div className="placeholder-page">
                <h2>Analytics Dashboard</h2>
                <p>Coming soon...</p>
              </div>
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* Default Route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;

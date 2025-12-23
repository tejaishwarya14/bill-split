import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import useNetworkStatus from './hooks/useNetworkStatus';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import GroupDetail from './pages/GroupDetail';
import Profile from './pages/Profile';

// Level 3: Protected Route Logic
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="h-screen flex items-center justify-center font-bold text-indigo-600">Loading BillSplitter...</div>;
  return user ? children : <Navigate to="/login" />;
};

export default function App() {
  const isOnline = useNetworkStatus();

  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        
        {/* Level 2: Internet Connection Check */}
        {!isOnline && (
          <div className="bg-red-600 text-white text-center p-3 font-bold sticky top-0 z-[100] animate-pulse">
            ⚠️ No Internet Connection. Check your network settings.
          </div>
        )}

        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Level 1 & 2 Protected Pages */}
          <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/group/:id" element={<ProtectedRoute><GroupDetail /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          
          {/* Redirect any unknown route to home */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
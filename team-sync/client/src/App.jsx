import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useSelector } from 'react-redux';
import { lazy, Suspense } from 'react';
import Team from './pages/Team';
import Profile from './pages/Profile';

// Standard Imports for Auth Pages (Load immediately)
import Login from './pages/Login';
import Register from './pages/Register';

// Lazy Load the Dashboard (Performance Optimization)
// This strictly follows your request to use lazy() and Suspense
const Dashboard = lazy(() => import('./pages/Dashboard'));

function App() {
  const { user } = useSelector((state) => state.auth);

  return (
    <>
      <Router>
        <div className="container">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
            <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />

            {/* Protected Routes (Lazy Loaded) */}
            <Route
              path="/"
              element={
                user ? (
                  <Suspense fallback={<div className="text-center mt-5">Loading Dashboard...</div>}>
                    <Dashboard />
                  </Suspense>
                ) : (
                  <Navigate to="/login" />
                )
              }
            />

            {/* Redirect unknown routes */}
            <Route path="*" element={<Navigate to="/" />} />
            <Route path="/team" element={user ? <Team /> : <Navigate to="/login" />} />
            <Route path="/profile" element={user ? <Profile /> : <Navigate to="/login" />} />
          </Routes>
        </div>
      </Router>
      <ToastContainer />
    </>
  );
}

export default App;
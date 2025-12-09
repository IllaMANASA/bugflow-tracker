import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import BugSearch from './components/BugSearch';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import BugList from './pages/BugList';
import BugDetail from './pages/BugDetail';
import NewBug from './pages/NewBug';
import AdminPanel from './pages/AdminPanel';
import AddUser from './pages/AddUser';
import MyBugs from './pages/MyBugs';

function App() {
  return (
    <Router>
      <AuthProvider>
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
                borderRadius: '8px',
              },
              success: {
                style: {
                  background: '#10B981',
                },
              },
              error: {
                style: {
                  background: '#EF4444',
                },
              },
            }}
          />

          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            {/* Protected Routes */}
            <Route
              path="/*"
              element={
                <ProtectedRoute>
                  <div className="min-h-screen">
                    <Navbar />
                    <Routes>
                      <Route path="/" element={<Navigate to="/dashboard" replace />} />
                      <Route path="/dashboard" element={<Dashboard />} />
                      <Route path="/bugs" element={<BugList />} />
                      <Route path="/bugs/new" element={<NewBug />} />
                      <Route path="/bugs/:id" element={<BugDetail />} />
                      <Route path="/bugs/my-bugs" element={<MyBugs />} />
                      <Route path="/bugs/search" element={<BugSearch />} />

                      <Route
                        path="/admin"
                        element={
                          <ProtectedRoute adminOnly>
                            <AdminPanel />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        path="/admin/add-user"
                        element={
                          <ProtectedRoute adminOnly>
                            <AddUser /> 
                          </ProtectedRoute>
                        }
                      />
                    </Routes>
                  </div>
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
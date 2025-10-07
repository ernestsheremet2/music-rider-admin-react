import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Navigation from './components/Navigation';
import EquipmentPage from './pages/EquipmentPage';
import TagsPage from './pages/TagsPage';
import CategoriesPage from './pages/CategoriesPage';
import ArticlesPage from './pages/ArticlesPage';
import InternationalPage from './pages/InternationalPage';
import ProfilePage from './pages/ProfilePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import { AuthProvider } from './lib/auth';
import { LocaleProvider } from './lib/locale-context';
import { useAuth } from './lib/hooks';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

function AppRoutes() {
  const { user } = useAuth();

  // If user is logged in and tries to access auth pages, redirect to dashboard
  if (user && ['/login', '/register'].includes(window.location.pathname)) {
    return <Navigate to="/" replace />;
  }

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/bhjkjhbdfviuytwyueir" element={<RegisterPage />} />
      
      <Route element={
        <ProtectedRoute>
          <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            <Navigation />
            <main className="flex-1 overflow-y-auto">
              <div className="max-w-7xl mx-auto px-8 py-8">
                  <Outlet />
              </div>
            </main>
          </div>
        </ProtectedRoute>
      }>
        <Route path="/" element={<Navigate to="/equipment" replace />} />
        <Route path="/equipment" element={<EquipmentPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/tags" element={<TagsPage />} />
        <Route path="/articles" element={<ArticlesPage />} />
        <Route path="/international" element={<InternationalPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <LocaleProvider>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </LocaleProvider>
  );
}

export default App;

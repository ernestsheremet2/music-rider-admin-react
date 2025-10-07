import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Navigation from './components/navigation';
import EquipmentPage from '@/pages/equipment';
import TagsPage from '@/pages/tags';
import CategoriesPage from '@/pages/categories';
import ArticlesPage from '@/pages/articles';
import InternationalPage from '@/pages/international';
import ProfilePage from './pages/profile-page';
import DevelopPage from '@/pages/develop';
import LoginPage from './pages/login-page';
import RegisterPage from './pages/register-page';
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
            <main className="flex-1 overflow-y-auto relative">
              <div className="max-w-7xl mx-auto p-8">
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
        <Route path="/develop" element={<DevelopPage />} />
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

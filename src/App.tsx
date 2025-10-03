import { Routes, Route, Navigate } from 'react-router-dom';
import Navigation from './components/Navigation';
import EquipmentPage from './pages/EquipmentPage';
import TagsPage from './pages/TagsPage';
import CategoriesPage from './pages/CategoriesPage';
import ArticlesPage from './pages/ArticlesPage';
import InternationalPage from './pages/InternationalPage';

function App() {
  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navigation />
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto px-8 py-8">
          <Routes>
            <Route path="/" element={<Navigate to="/equipment" replace />} />
            <Route path="/equipment" element={<EquipmentPage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/tags" element={<TagsPage />} />
            <Route path="/articles" element={<ArticlesPage />} />
            <Route path="/international" element={<InternationalPage />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default App;

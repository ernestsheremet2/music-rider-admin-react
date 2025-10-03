import { useState } from 'react';
import Navigation from './components/Navigation';
import EquipmentPage from './pages/EquipmentPage';
import TagsPage from './pages/TagsPage';
import CategoriesPage from './pages/SlugsPage';
import ArticlesPage from './pages/ArticlesPage';
import InternationalPage from './pages/InternationalPage';

function App() {
  const [currentPage, setCurrentPage] = useState('equipment');

  const renderPage = () => {
    switch (currentPage) {
      case 'equipment':
        return <EquipmentPage />;
      case 'tags':
        return <TagsPage />;
      case 'categories':
        return <CategoriesPage />;
      case 'articles':
        return <ArticlesPage />;
      case 'international':
        return <InternationalPage />;
      default:
        return <EquipmentPage />;
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto px-8 py-8">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

export default App;

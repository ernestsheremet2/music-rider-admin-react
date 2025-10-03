import { Package, Tags, Folder, FileText, Globe } from 'lucide-react';

type NavigationProps = {
  currentPage: string;
  onNavigate: (page: string) => void;
};

const navItems = [
  { id: 'equipment', label: 'Equipment', icon: Package },
  { id: 'categories', label: 'Categories', icon: Folder },
  { id: 'tags', label: 'Tags', icon: Tags },
  { id: 'articles', label: 'Articles', icon: FileText },
  { id: 'international', label: 'International', icon: Globe },
];

export default function Navigation({ currentPage, onNavigate }: NavigationProps) {
  return (
    <nav className="w-64 bg-gray-900 border-r border-gray-800 h-screen flex flex-col">
      <div className="p-6 border-b border-gray-800">
        <h1 className="text-2xl font-bold text-gray-100">Admin Panel</h1>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-6 py-3 text-left transition-colors rounded-lg ${
                isActive
                  ? 'bg-blue-900 text-blue-300 border-r-4 border-blue-500'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <Icon size={20} className={isActive ? 'text-blue-300' : 'text-gray-400'} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

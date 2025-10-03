import { Package, Tags, Link, FileText, Globe } from 'lucide-react';

type NavigationProps = {
  currentPage: string;
  onNavigate: (page: string) => void;
};

const navItems = [
  { id: 'equipment', label: 'Equipment', icon: Package },
  { id: 'tags', label: 'Tags', icon: Tags },
  { id: 'slugs', label: 'Slugs', icon: Link },
  { id: 'articles', label: 'Articles', icon: FileText },
  { id: 'international', label: 'International', icon: Globe },
];

export default function Navigation({ currentPage, onNavigate }: NavigationProps) {
  return (
    <nav className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-gray-800">Admin Panel</h1>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-6 py-3 text-left transition-colors ${
                isActive
                  ? 'bg-blue-50 text-blue-700 border-r-4 border-blue-700'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Icon size={20} className={isActive ? 'text-blue-700' : 'text-gray-500'} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

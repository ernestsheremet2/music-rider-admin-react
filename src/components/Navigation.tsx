import { FileText, Folder, Globe, Package, Tags, User, Code } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { LanguageToggle } from '../components/language-toggle.tsx';

const navItems = [
  { to: '/equipment', label: 'Equipment', icon: Package },
  { to: '/categories', label: 'Categories', icon: Folder },
  { to: '/tags', label: 'Tags', icon: Tags },
  { to: '/articles', label: 'Articles', icon: FileText },
  { to: '/international', label: 'International', icon: Globe },
];

export default function Navigation() {
  return (
    <nav className="w-64 bg-gray-900 border-r border-gray-800 h-screen flex flex-col">
      <div className="p-6 border-b border-gray-800">
        <h1 className="text-2xl font-bold text-gray-100">RIDER ADMIN</h1>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `w-full flex items-center gap-3 px-6 py-3 text-left transition-colors rounded-lg ${
                isActive
                  ? 'bg-blue-900 text-blue-300 border-r-4 border-blue-500'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              {({ isActive }) => (
                <>
                  <Icon size={20} className={isActive ? 'text-blue-300' : 'text-gray-400'} />
                  <span className="font-medium">{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>

      <div className="py-4 border-t border-gray-800">
        <LanguageToggle />

        <NavLink
          to="/profile"
          className={({ isActive }) => `w-full flex items-center gap-3 px-6 py-3 text-left transition-colors rounded-lg ${
            isActive
              ? 'bg-blue-900 text-blue-300 border-r-4 border-blue-500'
              : 'text-gray-300 hover:bg-gray-800 hover:text-white'
          }`}
        >
          {({ isActive }) => (
            <>
              <User size={20} className={isActive ? 'text-blue-300' : 'text-gray-400'} />
              <span className="font-medium">Profile</span>
            </>
          )}
        </NavLink>

        <NavLink
          to="/develop"
          className={({ isActive }) => `w-full flex items-center gap-3 px-6 py-3 text-left transition-colors rounded-lg ${
            isActive
              ? 'bg-blue-900 text-blue-300 border-r-4 border-blue-500'
              : 'text-gray-300 hover:bg-gray-800 hover:text-white'
          }`}
        >
          {({ isActive }) => (
            <>
              <Code size={20} className={isActive ? 'text-blue-300' : 'text-gray-400'} />
              <span className="font-medium">Develop</span>
            </>
          )}
        </NavLink>
      </div>
    </nav>
  );
}

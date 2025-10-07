import { Plus, RefreshCw } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  onRefresh?: () => void;
  onAdd?: () => void;
  addButtonText?: string;
  loading?: boolean;
}

export default function PageHeader({
  title,
  subtitle,
  onRefresh,
  onAdd,
  addButtonText = 'Add',
  loading = false,
}: PageHeaderProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-4xl font-bold text-gray-800">{title}</h1>
        <div className="flex gap-3">
          {onRefresh && (
            <button
              onClick={onRefresh}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors disabled:opacity-50"
            >
              <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
              Refresh
            </button>
          )}
          {onAdd && (
            <button
              onClick={onAdd}
              className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
            >
              <Plus size={20} />
              {addButtonText}
            </button>
          )}
        </div>
      </div>
      {subtitle && <p className="text-gray-600">{subtitle}</p>}
    </div>
  );
}
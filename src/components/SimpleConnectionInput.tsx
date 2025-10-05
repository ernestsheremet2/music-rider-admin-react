import { Plus, X } from 'lucide-react';
import { useState } from 'react';
import { ConnectionType, ConnectionTypeLabels } from '../lib/types/ConnectionType';

type SimpleConnectionInputProps = {
  label: string;
  connections: Record<ConnectionType, number>;
  onChange: (connections: Record<ConnectionType, number>) => void;
};

export default function SimpleConnectionInput({ label, connections, onChange }: SimpleConnectionInputProps) {
  const [selectedType, setSelectedType] = useState<ConnectionType | ''>('');
  const [quantity, setQuantity] = useState(1);

  const activeConnections = Object.entries(connections)
    .filter(([, count]) => count > 0)
    .map(([type]) => type as ConnectionType);

  const availableTypes = Object.values(ConnectionType)
    .filter(type => !activeConnections.includes(type));

  const handleAdd = () => {
    if (selectedType && quantity > 0) {
      onChange({
        ...connections,
        [selectedType]: quantity
      });
      setSelectedType('');
      setQuantity(1);
    }
  };

  const handleRemove = (type: ConnectionType) => {
    const newConnections = { ...connections };
    delete newConnections[type];
    onChange(newConnections);
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        {label}
      </label>

      {/* Active connections */}
      <div className="space-y-2">
        {activeConnections.map(type => (
          <div key={type} className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg">
            <span className="flex-1 text-sm font-medium text-gray-700">
              {ConnectionTypeLabels[type]}
            </span>
            <span className="px-2 py-1 bg-gray-200 rounded text-sm font-medium text-gray-700">
              {connections[type]}
            </span>
            <button
              type="button"
              onClick={() => handleRemove(type)}
              className="p-1 text-gray-500 hover:text-red-500 transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        ))}
      </div>

      {/* Add new connection */}
      {availableTypes.length > 0 && (
        <div className="mt-4 bg-blue-50 p-3 rounded-xl border border-blue-100">
          <div className="flex items-center gap-2 mb-2">
            <Plus size={16} className="text-blue-500" />
            <span className="text-sm font-medium text-blue-700">Add new connection</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex-1">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value as ConnectionType)}
                className="w-full px-3 py-2 bg-white border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm shadow-sm hover:border-blue-300 transition-colors"
              >
                <option value="">Connection</option>
                {availableTypes.map(type => (
                  <option key={type} value={type}>
                    {ConnectionTypeLabels[type]}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="w-16">
              <input
                type="number"
                min="1"
                defaultValue={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-full px-3 py-2 bg-white border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm shadow-sm hover:border-blue-300 transition-colors"
                placeholder="Count"
              />
            </div>

            <button
              type="button"
              onClick={handleAdd}
              disabled={!selectedType}
              className="w-10 h-10 flex items-center justify-center bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-blue-600 shadow-sm hover:shadow-md"
            >
              <Plus size={20} className="transform group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
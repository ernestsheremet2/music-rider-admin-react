import { ConnectionType, ConnectionTypeLabels } from '../lib/types/ConnectionType';

type ConnectionInputProps = {
  label: string;
  connections: Record<ConnectionType, number>;
  onChange: (connections: Record<ConnectionType, number>) => void;
};

export default function ConnectionInput({ label, connections, onChange }: ConnectionInputProps) {
  const handleChange = (type: ConnectionType, value: number) => {
    onChange({
      ...connections,
      [type]: value >= 0 ? value : 0
    });
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <div className="grid gap-2">
        {Object.values(ConnectionType).map((type) => (
          <div key={type} className="flex items-center gap-2">
            <label className="w-32 text-sm text-gray-600">
              {ConnectionTypeLabels[type]}
            </label>
            <input
              type="number"
              min="0"
              value={connections[type] || 0}
              onChange={(e) => handleChange(type, parseInt(e.target.value) || 0)}
              className="w-20 px-2 py-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
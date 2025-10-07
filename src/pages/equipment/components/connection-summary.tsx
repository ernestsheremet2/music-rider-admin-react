import { ConnectionType, ConnectionTypeLabels, ConnectionInputs, ConnectionOutputs } from '@/types';

type ConnectionSummaryProps = {
  connections: ConnectionInputs | ConnectionOutputs;
  className?: string;
};

export default function ConnectionSummary({ connections, className = '' }: ConnectionSummaryProps) {
  const totalConnections = Object.values(connections).reduce((sum, count) => sum + count, 0);

  const connectionCounts = Object.entries(connections)
    .filter(([_, count]) => count > 0)
    .reduce((acc, [type, count]) => {
      acc[type as ConnectionType] = count;
      return acc;
    }, {} as Record<ConnectionType, number>);

  if (totalConnections === 0) {
    return <span className={`text-gray-500 ${className}`}>None</span>;
  }

  return (
    <div className={`space-y-1 ${className}`}>
      {Object.entries(connectionCounts).map(([type, count]) => (
        <div key={type} className="flex items-center gap-1 text-sm">
          <span className="font-medium">{ConnectionTypeLabels[type as ConnectionType]}:</span>
          <span className="text-gray-600">{count}</span>
        </div>
      ))}
    </div>
  );
}

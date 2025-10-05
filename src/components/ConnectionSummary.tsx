import { ConnectionType } from '../lib/types/ConnectionType';

type ConnectionSummaryProps = {
  connections: Record<ConnectionType, number>;
  className?: string;
};

export default function ConnectionSummary({ connections, className = '' }: ConnectionSummaryProps) {
  const totalConnections = Object.values(connections).reduce((sum, count) => sum + count, 0);

  // Group connections by type (XLR, Jack, Mini-Jack, RCA)
  const groupedConnections = Object.entries(connections).reduce((groups, [type, count]) => {
    if (count === 0) return groups;

    const baseType = type.toLowerCase().replace('male', '').replace('female', '').trim();
    if (!groups[baseType]) {
      groups[baseType] = { male: 0, female: 0 };
    }
    if (type.toLowerCase().includes('male')) {
      groups[baseType].male += count;
    } else {
      groups[baseType].female += count;
    }
    return groups;
  }, {} as Record<string, { male: number; female: number }>);

  if (totalConnections === 0) {
    return <span className={`text-gray-500 ${className}`}>None</span>;
  }

  return (
    <div className={`space-y-1 ${className}`}>
      {Object.entries(groupedConnections).map(([type, counts]) => {
        const total = counts.male + counts.female;
        if (total === 0) return null;

        return (
          <div key={type} className="flex items-center gap-1 text-sm">
            <span className="font-medium">{type}:</span>
            {counts.female > 0 && (
              <span className="text-gray-600">
                {counts.female}♀
              </span>
            )}
            {counts.male > 0 && counts.female > 0 && (
              <span className="text-gray-400 mx-0.5">+</span>
            )}
            {counts.male > 0 && (
              <span className="text-gray-600">
                {counts.male}♂
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}